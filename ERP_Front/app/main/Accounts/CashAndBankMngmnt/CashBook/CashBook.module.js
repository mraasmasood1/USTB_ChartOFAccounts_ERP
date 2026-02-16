(function() {
    'use strict';
    angular.module('app.CashBook', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider) {
        //State
        $stateProvider.state('app.CashBook', {
            url: '/CashBook',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/CashAndBankMngmnt/CashBook/CashBook.html',
                    controller: 'CashBookController as vm'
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