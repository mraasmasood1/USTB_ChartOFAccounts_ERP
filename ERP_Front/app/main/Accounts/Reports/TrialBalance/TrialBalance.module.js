(function() {
    'use strict';
    angular.module('app.TrialBalance', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider) {
        //State
        $stateProvider.state('app.TrialBalance', {
            url: '/TrialBalance',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/Reports/TrialBalance/TrialBalance.html',
                    controller: 'TrialBalanceController as vm'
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