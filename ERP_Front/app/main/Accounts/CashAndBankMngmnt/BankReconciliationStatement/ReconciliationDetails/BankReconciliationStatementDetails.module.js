(function() {
    'use strict';
    angular.module('app.BankReconciliationStatementDetails', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider) {
        //State
        $stateProvider.state('app.BankReconciliationStatementDetails', {
            url: '/BankReconciliationStatementDetails',
            views: {
                'content@app': {
                    
                    templateUrl: 'app/main/Accounts/CashAndBankMngmnt/BankReconciliationStatement/ReconciliationDetails/BankReconciliationStatementDetails.html',
                    controller: 'BankReconciliationStatementDetailsController as vm'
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