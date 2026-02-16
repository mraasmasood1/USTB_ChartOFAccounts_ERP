(function () {
    'use strict';

    angular
        .module('app.Accounts', [
            'app.chartOfAccounts',
            // 'app.LedgerBalance',
            'app.viewBudget',
            'app.addeditBudget',
            'app.vouchers',
            'app.AddEditVoucher',
            'app.ChequBookDetail',
            'app.TrialBalance',
            'app.DepreciationCal',
            'app.FixedAssetsSchedule',
            'app.CashBook',
            'app.BankReconciliationStatement',
            'app.AddEditBankReconciliationStatement',
            'app.BankReconciliationStatementDetails',
            'app.BudgetReport',
            'app.ChequBook',
            'app.approvalactivities',
            'app.CreateBudgetWithUC'
        ])
        .config(config);

    /** @ngInject */
    function config(msNavigationServiceProvider) {

        msNavigationServiceProvider.saveItem('Accounts', {
            title: 'Accounts & Finance',
            icon: 'icon-diamond',
            weight: 8
        });

        msNavigationServiceProvider.saveItem('Accounts.chartOfAccounts', {
            title: 'Chart Of Accounts',
            state: 'app.chartOfAccounts',
            weight: 1
        });



        msNavigationServiceProvider.saveItem('Accounts.Reports.BalanceSheetReport', {
            title: 'Balance Sheet',
            state: 'app.BalanceSheetReport',
            weight: 3
        });

    

        msNavigationServiceProvider.saveItem('Accounts.Reports.IncomeAndExpenditureReport', {
            title: 'Income & Expenditures',
            state: 'app.IncomeAndExpenditureReport',
            weight: 3
        });


        // msNavigationServiceProvider.saveItem('Accounts.LedgerBalance', {
        //     title: 'Budget',
        //     state: 'app.LedgerBalance',
        //     weight: 1
        // });

        // msNavigationServiceProvider.saveItem('Accounts.Reports', {
        //     title: 'Reports',
        //     state: 'app.Reports',
        //     weight: 1
        // });
        msNavigationServiceProvider.saveItem('Accounts.Reports.TrialBalance', {
            title: 'Trial Balance',
            state: 'app.TrialBalance',
            weight: 1
        });




        msNavigationServiceProvider.saveItem('Accounts.Reports.GeneralLedgerReport', {
            title: 'General Ledger Report',
            state: 'app.GeneralLedgerReport',
            weight: 1
        });


        msNavigationServiceProvider.saveItem('Accounts.Reports.FixedAssetsSchedule', {
            title: 'Fixed Assets Schedule',
            state: 'app.FixedAssetsSchedule',
            weight: 1
        });


        msNavigationServiceProvider.saveItem('Accounts.Budget.ViewBudget', {
            title: 'Budget vs Actual',
            state: 'app.viewBudget',
            weight: 1
        });




        msNavigationServiceProvider.saveItem('Accounts.Budget.addeditBudget', {
            title: 'Create Budget',
            state: 'app.addeditBudget',
            weight: 1
        });


        // msNavigationServiceProvider.saveItem('Accounts.Budget.budgetReport', {
        //     title: 'Budget Report',
        //     state: 'app.budgetReport',
        //     weight: 1
        // });

        // msNavigationServiceProvider.saveItem('Accounts.vouchers', {
        //     title: 'Vouchers',
        //     state: 'app.vouchers',
        //     weight: 1
        // });

        // msNavigationServiceProvider.saveItem('Accounts.Vouchers', {
        //     title: 'Vouchers',

        //     weight: 1
        // });

        msNavigationServiceProvider.saveItem('Accounts.Vouchers.AddEditVoucher', {
            title: 'Create Voucher',
            state: 'app.AddEditVoucher',
            weight: 2
        });



        msNavigationServiceProvider.saveItem('Accounts.Vouchers.vouchersList', {
            title: 'View Vouchers',
            state: 'app.vouchers',
            weight: 1
        });



        msNavigationServiceProvider.saveItem('Accounts.FixedAssetMngmnt', {
            title: 'Fixed Asset Mgt',
            // icon: 'icon-diamond',
            weight: 8
        });

        msNavigationServiceProvider.saveItem('Accounts.FixedAssetMngmnt.DepreciationCal', {
            title: 'Depreciation Calculation',
            state: 'app.DepreciationCal',
            weight: 1
        });

        msNavigationServiceProvider.saveItem('Accounts.CashAndBankMngmnt', {
            title: 'Cash And Bank Mgt',
            // icon: 'icon-diamond',
            weight: 8
        });

        msNavigationServiceProvider.saveItem('Accounts.CashAndBankMngmnt.CashBook', {
            title: 'Cash Book',
            state: 'app.CashBook',
            weight: 3
        });

        msNavigationServiceProvider.saveItem('Accounts.CashAndBankMngmnt.BankReconciliationStatement', {
            title: 'Bank Reconciliation Statement',
            state: 'app.BankReconciliationStatement',
            weight: 3
        });
        
        msNavigationServiceProvider.saveItem('Accounts.CashAndBankMngmnt.ChequBook', {
            title: 'Cheque Book',
            state: 'app.ChequBook',
            weight: 3
        });
        msNavigationServiceProvider.saveItem('Accounts.approvalactivities', {
            title: 'Approval Activities',
            state: 'app.approvalactivities',
            weight: 3
        });
    }

})();