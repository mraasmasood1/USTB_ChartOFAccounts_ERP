(function() {
    'use strict';

    angular
        .module('app.core', [
            'app.services',
            'ngAnimate',
            'ngAria',
            'ngCookies',
            'ngMessages',
            'ngResource',
            'ngSanitize',
            'ngMaterial',
            'pascalprecht.translate',
            'ui.router',
            'nvd3',
            'gridshore.c3js.chart',
            'uiGmapgoogle-maps',
            'textAngular',
            'ui-notification',
            'LocalStorageModule',
            'oitozero.ngSweetAlert',
            'ngFileSaver'
        ]);
})();