(function() {
    'use strict';
    angular.module('app.GeneralLedgerReport', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.GeneralLedgerReport', {
            url: '/GeneralLedgerReport',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/Reports/general-ledger-report/general-ledger-report.html',
                    controller: 'GeneralLedgerReportController as vm'
                }
            }
        });
    }

})();