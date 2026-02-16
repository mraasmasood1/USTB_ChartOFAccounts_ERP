(function() {
    'use strict';
    angular.module('app.viewBudget', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.viewBudget', {
            url: '/viewBudget',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/budget/view-budget/view-budget.html',
                    controller: 'viewBudgetController as vm'
                }
            }
        });
        // msNavigationServiceProvider.saveItem('LedgerBalance', {
        //     title: 'LedgerBalance',
        //     icon: 'icon-cog',
        //     state: 'app.viewBudget',
        //     weight: 4
        // });

    }

})();