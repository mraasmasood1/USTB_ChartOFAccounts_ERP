(function() {
    'use strict';
    angular.module('app.DepreciationCal', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider) {
        //State
        $stateProvider.state('app.DepreciationCal', {
            url: '/DepreciationCal',
            params: { ChartOfAccountModId: 51 },
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/FixedAssetMngmnt/DepreciationCal/DepreciationCal.html',
                    controller: 'DepreciationCalController as vm'
                }
            }
        });


        // msNavigationServiceProvider.saveItem('DepreciationCal', {
        //     title: 'Depreciation Calculation',
        //     icon: 'icon-cog',
        //     state: 'app.DepreciationCal',
        //     weight: 4
        // });


    }

})();