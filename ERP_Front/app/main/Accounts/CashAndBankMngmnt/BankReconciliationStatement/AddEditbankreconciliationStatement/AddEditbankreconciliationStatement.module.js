(function() {
    'use strict';
    angular.module('app.AddEditBankReconciliationStatement', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider) {
        //State
        $stateProvider.state('app.AddEditBankReconciliationStatement', {
            url: '/AddEditBankReconciliationStatement',
            views: {
                'content@app': {
                    
                    templateUrl: 'app/main/Accounts/CashAndBankMngmnt/BankReconciliationStatement/AddEditbankreconciliationStatement/AddEditbankreconciliationStatement.html',
                    controller: 'AddEditBankReconciliationStatementController as vm'
                }
            }
        });
        // msNavigationServiceProvider.saveItem('TrialBalance', {
        //     title: 'TrialBalance',
        //     icon: 'icon-cog',
        //     state: 'app.TrialBalance',
        //     weight: 4
        // });

    }

})();