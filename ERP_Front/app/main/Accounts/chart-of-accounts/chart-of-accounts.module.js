(function () {
    'use strict';
    angular.module('app.chartOfAccounts', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.chartOfAccounts', {
            url: '/chartOfAccounts',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/chart-of-accounts/chart-of-accounts.html',
                    controller: 'ChartOfAccountsController as vm'
                }
            }
        });
        // msNavigationServiceProvider.saveItem('chartOfAccounts', {
        //     title: 'Chart Of Accounts',
        //     icon: 'icon-cog',
        //     state: 'app.chartOfAccounts',
        //     weight: 3
        // });

    }

})();