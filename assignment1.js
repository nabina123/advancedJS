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

function formatAccount(account )
{
  

}