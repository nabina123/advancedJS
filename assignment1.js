const accounts = [
    {
        id: 101, holder: 'Ali Hassan', balance: 2500, isActive: true, transactions:
            [200, -50, -100]
    },
    {
        id: 102, holder: 'Sara Ali', balance: null, isActive: true, transactions:
            [500, -120]
    },
    {
        id: 103, holder: null, balance: 900, isActive: false, transactions:
            [100, -20, -30]
    },
    {
        id: 104, holder: 'John Doe', balance: 5000, isActive: true, transactions:
            [1000, -200, -300, 150]
    }
];
const roleCapabilities = {
    Viewer: {
        viewAccount(accountId) {
            return `${this.name} viewed account ${accountId}`;
        }
    },
    Auditor: {
        viewAuditLogs() {
            return `${this.name} viewed audit logs`;
        }
    },
    Approver: {
        approveLoan(loanId) {
            return `${this.name} approved loan ${loanId}`;
        }
    },
    TransferOperator: {
        transferFunds(fromId, toId, amount) {
            return `${this.name} transferred $${amount} from ${fromId} to ${toId}`;
        }
    }
};

// Use a default holder of 'UNKNOWN' when holder is missing or null
// • Use a default balance of 0 when balance is null or undefined — use ??, not ||
// • Add a status property: 'ACTIVE' or 'INACTIVE' based on isActive
// • Add an availableBalance property equal to the safe balance value
// • The same input must always produce the same output — that is what makes it a pure function

//Task 1  Pure Function — Safe Account Formatter
function formatAccount(account) {

    let safeHolder = account.holder ?? 'UNKNOWN';
    let safeBalance = account.balance ?? 0;

    return {
        ...account,
        holder: safeHolder,
        balance: safeBalance,
        status: account.isActive ? 'ACTIVE' : 'INACTIVE',
        availableBalance: safeBalance
    };
}



//Task 2  Imperative to Functional Refactor
function accountsWithBonus(accounts) {
    const result = accounts
        .filter(account => account.isActive && (account.balance ?? 0) && account.balance > 1000)
        .map(account => ({
            id: account.id,
            holder: account.holder.toUpperCase() ?? 'UNKNOWN',
            balanceWithBonus: (account.balance ?? 0) * 1.02
        }));

}

//Task 3  reduce — Transaction Summary
function getNetTransactionTotal(transactions) {

    const total = transactions.reduce((sum, amount) => sum + amount, 0);
    //console.log(total);


}

//Task 4- First-Class & Higher-Order Functions
//formatter separates the formatting functionality and makes it reusable and maintainable
function processAccounts(account, formatter) {
    return account.map(acc => formatter(acc));
}


const summaries = processAccounts(accounts, formatAccount);

const names = processAccounts(accounts, (acc) => acc.holder ?? 'UNKNOWN');




//Task-5

// When a method is passed as a plain callback to setTimeout,
// it loses its original object context. In a browser, `this`
// refers to the global object (window), not accountAlert.
// Therefore, this.bankName is undefined.

const accountAlert = {
    bankName: 'Secure Bank',
    sendAlert() {
       // console.log(this.bankName + ' alert sent');
    }
};

setTimeout(accountAlert.sendAlert.bind(accountAlert), 2000);
//bind() fixes this, while an arrow wrapper calls the method through its object.
setTimeout(() => accountAlert.sendAlert(), 2000);



//Task-6
// Currying lets us set the rate once and reuse the function with different amounts without passing the rate every time.

function createFeeCalculator(rate) {
    // your code — do not calculate anything here yet

    function nestedfeeCalculator(amount) {
         return rate * amount ;
    }
        return nestedfeeCalculator;
}

const wireFee = createFeeCalculator(0.015);
const internationalFee = createFeeCalculator(0.03);
const atmFee = createFeeCalculator(0.005);

// console.log(wireFee(1000));
// console.log(wireFee(2000));
// console.log(internationalFee(1000));  
// console.log(atmFee(500));


//Task -7 Composition lets us mix and reuse roles easily without creating a separate class for every role combination supporting the multiple inheritence
function createEmployee(name) {
  return { name };
}
 
// Composition avoids exponential class explosion and fragile inheritance chains as role combinations grow.
const ali = Object.assign(
  createEmployee('Ali'),
  roleCapabilities.Viewer,
  roleCapabilities.Auditor
);
 
const sara = Object.assign(
  createEmployee('Sara'),
  roleCapabilities.Viewer,
  roleCapabilities.TransferOperator
);
 
const mona = Object.assign(
  createEmployee('Mona'),
  roleCapabilities.Approver,
  roleCapabilities.Auditor,
  roleCapabilities.Viewer
);
 
// Demonstrating multiple valid calls per employee
console.log(ali.viewAccount(101)); // 'Ali viewed account 101'
console.log(ali.viewAuditLogs()); // 'Ali viewed audit logs'
 
console.log(sara.viewAccount(102)); // 'Sara viewed account 102'
console.log(sara.transferFunds(101, 102, 500)); // 'Sara transferred $500 from 101 to 102'
 
console.log(mona.approveLoan('L-99')); // 'Mona approved loan L-99'
console.log(mona.viewAuditLogs()); // 'Mona viewed audit logs'
console.log(mona.viewAccount(104)); // 'Mona viewed account 104'


//Task-8
// Prototype methods are shared by all instances, saving memory, while assigning methods directly to each object creates separate properties for every instance.
class BankEmployee {
  constructor(name) {
    this.name = name;
  }
 
  getName() {
    return this.name;
  }
}
 
// Assigning to BankEmployee.prototype shares one method copy across all instances, whereas Task 7 copies methods onto each individual object.
Object.assign(
  BankEmployee.prototype,
  roleCapabilities.Viewer,
  roleCapabilities.Auditor
);
 
const reviewer = new BankEmployee('Layla');
 
console.log(reviewer.viewAccount(103)); // 'Layla viewed account 103'
console.log(reviewer.viewAuditLogs()); // 'Layla viewed audit logs'


//Optional challenge
 
const secureTransfer = {
  transferIfApproved(amount, approved) {
    if (!approved) {
      return 'Transfer denied';
    }
 
    return `Transfer of $${amount} successful`;
  }
};
 
// Added secure transfer capability to Sara.
Object.assign(sara, secureTransfer);
 
console.log('BONUS - DENIED:', sara.transferIfApproved(5000, false));
console.log('BONUS - APPROVED:', sara.transferIfApproved(5000, true));