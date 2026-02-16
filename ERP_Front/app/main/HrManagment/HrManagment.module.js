(function () {
    'use strict';

    angular
        .module('app.HrManagment', [
            // 'app.chartOfAccounts'
        ])
        .config(config);

    /** @ngInject */
    function config( msNavigationServiceProvider) {

        msNavigationServiceProvider.saveItem('HrManagment', {
            title: 'Hr-Management',
            icon: 'icon-human',
            weight: 8
        });

        // msNavigationServiceProvider.saveItem('Accounts.chartOfAccounts', {
        //     title: 'Chart Of Accounts',
        //     state: 'app.chartOfAccounts',
        //     weight: 1
        // });
        
        
    }

})();