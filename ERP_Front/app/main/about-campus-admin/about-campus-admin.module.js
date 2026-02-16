(function() {
    'use strict';

    angular
        .module('app.aboutcampusadmin', [])
        .config(config);

    /** @ngInject */
    function config($stateProvider, msApiProvider, msNavigationServiceProvider) {
        $stateProvider.state('app.about_campusadmin', {
            url: '/aboutcampusadmin',
            views: {
                'content@app': {
                    templateUrl: 'app/main/about-campus-admin/about-campus-admin.html',
                    controller: 'AboutCampusAdminController as vm'
                }
            },
            bodyClass: 'CampusAdminaboutView'
        });
    }

})();