(function() {
    'use strict';
    angular.module('app.businessEntities', [])
        .config(config);
    /**@ Inject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        //State
        $stateProvider.state('app.businessEntities', {
            url: '/businessEntities',
            views: {
                'content@app': {
                    
                    templateUrl: 'app/main/Accounts/business-entities/business-entities.html',
                    controller: 'BusinessEntitiesController as vm'
                }
            }
        });
        
        // msNavigationServiceProvider.saveItem('businessEntities', {
        //     title: 'Business Entities',
        //     icon: 'icon-cog',
        //     state: 'app.businessEntities',
        //     weight: 2
        // });

    }

})();