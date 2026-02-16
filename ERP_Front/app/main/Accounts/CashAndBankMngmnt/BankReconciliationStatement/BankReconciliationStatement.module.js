(function() {
    'use strict';
    angular.module('app.BankReconciliationStatement', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider) {
        //State
        $stateProvider.state('app.BankReconciliationStatement', {
            url: '/BankReconciliationStatement',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/CashAndBankMngmnt/BankReconciliationStatement/BankReconciliationStatement.html',
                    controller: 'BankReconciliationStatementController as vm'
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