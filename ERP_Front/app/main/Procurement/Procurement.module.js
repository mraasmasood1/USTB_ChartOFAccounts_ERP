(function () {
    'use strict';

    angular
        .module('app.Procurement', [
            // 'app.chartOfAccounts'
        ])
        .config(config);

    /** @ngInject */
    function config( msNavigationServiceProvider) {

        msNavigationServiceProvider.saveItem('Procurement', {
            title: 'Procurement',
            icon: 'icon-account-plus',
            weight: 8
        });

        // msNavigationServiceProvider.saveItem('Accounts.chartOfAccounts', {
        //     title: 'Chart Of Accounts',
        //     state: 'app.chartOfAccounts',
        //     weight: 1
        // });
        
        
    }

})();