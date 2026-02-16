(function() {
    'use strict';
    angular.module('app.FixedAssetsSchedule', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider) {
        //State
        $stateProvider.state('app.FixedAssetsSchedule', {
            url: '/FixedAssetsSchedule',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/Reports/FixedAssetSchedule/FixedAssetsSchedule.html',
                    controller: 'FixedAssetsScheduleController as vm'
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