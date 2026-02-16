(function() {
    'use strict';
    angular.module('app.AddEditVoucher', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.AddEditVoucher', {
            url: '/AddEditVoucher?isedit',
            views: {
                'content@app': {
                    templateUrl: 'app/main/Accounts/vouchers/add-edit-vouchers/add-edit-vouchers.html',
                    controller: 'AddEditVoucherController as vm'
                }
            }
        });


        // $stateProvider.state('app.FixedAssetsSchedule', {
        //     url: '/FixedAssetsSchedule',
        //     views: {
        //         'content@app': {
        //             templateUrl: 'app/main/Accounts/Reports/FixedAssetSchedule/FixedAssetsSchedule.html',
        //             controller: 'FixedAssetsScheduleController as vm'
        //         }
        //     }
        // });
    }

})();