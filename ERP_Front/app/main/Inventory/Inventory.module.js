(function () {
    'use strict';

    angular
        .module('app.Inventory', [
            // 'app.chartOfAccounts'
        ])
        .config(config);

    /** @ngInject */
    function config( msNavigationServiceProvider) {

        msNavigationServiceProvider.saveItem('Inventory', {
            title: 'Inventory',
            icon: 'icon-cart',
            weight: 8
        });

        // msNavigationServiceProvider.saveItem('Accounts.chartOfAccounts', {
        //     title: 'Chart Of Accounts',
        //     state: 'app.chartOfAccounts',
        //     weight: 1
        // });
        
        
    }

})();