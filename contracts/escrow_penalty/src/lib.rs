#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, token, Address, Env, String};

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Escrow(u64),
    Count,
    Treasury,
}

#[contracttype]
#[derive(Clone, PartialEq, Eq)]
pub enum Status {
    Funded,
    Submitted,
    Disputed,
    Resolved,
    Completed,
}

#[contracttype]
#[derive(Clone)]
pub struct EscrowContract {
    pub client: Address,
    pub freelancer: Address,
    pub enforcer: Address,
    pub usdc_token: Address,
    pub amount: i128,
    pub penalty_rate_bps: u32,
    pub platform_fee_bps: u32, // 200 bps = 2% AnchorRemit service fee
    pub dispute_fee_bps: u32,  // 50 bps = 0.5% dispute initiation fee (paid by requester)
    pub deliverable_hash: String,
    pub status: Status,
}

#[contract]
pub struct AnchorRemitUsdcEscrow;

#[contractimpl]
impl AnchorRemitUsdcEscrow {
    /// Khoi tao dia chi kho quy AnchorRemit nhan phi dich vu 2%
    pub fn init_treasury(env: Env, treasury: Address) {
        env.storage().instance().set(&DataKey::Treasury, &treasury);
    }

    /// 1. Goi Soroban -> Chuyen token USDC vao contract ky quy
    pub fn create_escrow(
        env: Env,
        client: Address,
        freelancer: Address,
        enforcer: Address,
        usdc_token: Address,
        amount: i128,
        penalty_rate_bps: u32,
    ) -> u64 {
        client.require_auth();
        assert!(amount > 0, "So tien ky quy USDC phai lon hon 0");
        assert!(penalty_rate_bps <= 5000, "Ty le phat toi da 50%");
        assert!(enforcer != client && enforcer != freelancer, "Nguoi xu phat phai doc lap");

        // Chuyen USDC tu vi Client vao dia chi Smart Contract Soroban
        let token_client = token::Client::new(&env, &usdc_token);
        token_client.transfer(&client, &env.current_contract_address(), &amount);

        let id: u64 = env.storage().instance().get(&DataKey::Count).unwrap_or(0) + 1;
        let escrow = EscrowContract {
            client,
            freelancer,
            enforcer,
            usdc_token,
            amount,
            penalty_rate_bps,
            platform_fee_bps: 200, // Phi dich vu nen tang co dinh 2% (200 bps)
            dispute_fee_bps: 50,   // Phi khoi tao khieu nai 0.5% (50 bps) do nguoi yeu cau chiu
            deliverable_hash: String::from_str(&env, ""),
            status: Status::Funded,
        };

        env.storage().instance().set(&DataKey::Escrow(id), &escrow);
        env.storage().instance().set(&DataKey::Count, &id);
        id
    }

    pub fn submit_work(env: Env, id: u64, deliverable_hash: String) {
        let mut escrow: EscrowContract = env.storage().instance().get(&DataKey::Escrow(id)).unwrap();
        escrow.freelancer.require_auth();
        assert!(escrow.status == Status::Funded, "Trang thai hop dong khong hop le");
        escrow.deliverable_hash = deliverable_hash;
        escrow.status = Status::Submitted;
        env.storage().instance().set(&DataKey::Escrow(id), &escrow);
    }

    /// 2. Contract phan phoi token USDC khi giai ngan (khau tru 2% phi dich vu nen tang)
    pub fn approve_release(env: Env, id: u64) {
        let mut escrow: EscrowContract = env.storage().instance().get(&DataKey::Escrow(id)).unwrap();
        escrow.client.require_auth();
        assert!(escrow.status == Status::Submitted || escrow.status == Status::Funded, "Khong the giai ngan");

        let fee_amount = (escrow.amount * (escrow.platform_fee_bps as i128)) / 10000;
        let freelancer_net = escrow.amount - fee_amount;

        let token_client = token::Client::new(&env, &escrow.usdc_token);
        if freelancer_net > 0 {
            token_client.transfer(&env.current_contract_address(), &escrow.freelancer, &freelancer_net);
        }
        if fee_amount > 0 {
            if let Some(treasury) = env.storage().instance().get::<DataKey, Address>(&DataKey::Treasury) {
                token_client.transfer(&env.current_contract_address(), &treasury, &fee_amount);
            }
        }
        escrow.status = Status::Completed;
        env.storage().instance().set(&DataKey::Escrow(id), &escrow);
    }

    /// Mo khieu nai & thu phi yeu cau khieu nai 0.5% tu nguoi gui yeu cau
    pub fn open_dispute(env: Env, id: u64, caller: Address) {
        caller.require_auth();
        let mut escrow: EscrowContract = env.storage().instance().get(&DataKey::Escrow(id)).unwrap();
        assert!(caller == escrow.client || caller == escrow.freelancer, "Khong co quyen khieu nai");

        let dispute_fee = (escrow.amount * (escrow.dispute_fee_bps as i128)) / 10000;
        if dispute_fee > 0 {
            if let Some(treasury) = env.storage().instance().get::<DataKey, Address>(&DataKey::Treasury) {
                let token_client = token::Client::new(&env, &escrow.usdc_token);
                token_client.transfer(&caller, &treasury, &dispute_fee);
            }
        }

        escrow.status = Status::Disputed;
        env.storage().instance().set(&DataKey::Escrow(id), &escrow);
    }

    /// 3. Phan xu tranh chap & phan phoi token (khau tru 2% phi dich vu tren phan Freelancer thuc nhan)
    pub fn resolve_and_penalize(env: Env, id: u64, freelancer_pct: u32, fault_party: u32) {
        let mut escrow: EscrowContract = env.storage().instance().get(&DataKey::Escrow(id)).unwrap();
        escrow.enforcer.require_auth();
        assert!(escrow.status == Status::Disputed, "Hop dong khong tranh chap");
        assert!(freelancer_pct <= 100, "Ty le khong hop le");

        let mut freelancer_gross = (escrow.amount * (freelancer_pct as i128)) / 100;
        let penalty_amount = (escrow.amount * (escrow.penalty_rate_bps as i128)) / 10000;

        if fault_party == 1 {
            let deduction = if freelancer_gross >= penalty_amount { penalty_amount } else { freelancer_gross };
            freelancer_gross -= deduction;
        } else if fault_party == 2 {
            let client_share = escrow.amount - freelancer_gross;
            let bonus = if client_share >= penalty_amount { penalty_amount } else { client_share };
            freelancer_gross += bonus;
        }

        let client_share = escrow.amount - freelancer_gross;
        let fee_amount = (freelancer_gross * (escrow.platform_fee_bps as i128)) / 10000;
        let freelancer_net = freelancer_gross - fee_amount;

        let token_client = token::Client::new(&env, &escrow.usdc_token);
        if freelancer_net > 0 {
            token_client.transfer(&env.current_contract_address(), &escrow.freelancer, &freelancer_net);
        }
        if fee_amount > 0 {
            if let Some(treasury) = env.storage().instance().get::<DataKey, Address>(&DataKey::Treasury) {
                token_client.transfer(&env.current_contract_address(), &treasury, &fee_amount);
            }
        }
        if client_share > 0 {
            token_client.transfer(&env.current_contract_address(), &escrow.client, &client_share);
        }
        escrow.status = Status::Resolved;
        env.storage().instance().set(&DataKey::Escrow(id), &escrow);
    }
}
