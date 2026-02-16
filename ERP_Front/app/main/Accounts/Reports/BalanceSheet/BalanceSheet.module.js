(function() {
    'use strict';
    angular.module('app.BalanceSheetReport', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider) {
        //State
        $stateProvider.state('app.BalanceSheetReport', {
            url: '/BalanceSheetReport',
            params: { ChartOfAccountModId: 51 },
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/Reports/BalanceSheet/BalanceSheet.html',
                    controller: 'BalanceSheetReportController as vm'
                }
            }
        });


        // msNavigationServiceProvider.saveItem('TrialBalance', {
        //     title: 'Balance Sheet',
        //     icon: 'icon-cog',
        //     state: 'app.TrialBalance',
        //     weight: 4
        // });


    }

})();