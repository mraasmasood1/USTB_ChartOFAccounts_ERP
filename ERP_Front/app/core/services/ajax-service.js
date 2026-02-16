(function() {
    'use strict';

    angular
        .module('app.core')
        .factory('HTTP', HTTP);

    /** @ngInject */
    function HTTP($window, Notification, $http, APIDataParser, KeyService, StorageService, localStorageService) {

        return {

            /*
             *
             * HTTTP GET
             * 
             */

            get: function(baseUrl, callback) {
                var tokkenKey = KeyService.getConstantsKey().TOKKEN_KEY;
                var Token = StorageService.getItem(localStorageService, tokkenKey).access_token;
                var reqHttp = {
                    method: 'GET',
                    url: baseUrl,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Authorization': 'bearer ' + Token
                    }
                }
                $http(reqHttp).then(function(response) {
                        // console.log(response.data);
                        callback(true, response)
                    },
                    function(error) {
                        callback(false, error)
                    })
            },
            getWithoutToken: function(baseUrl, callback) {
              
                var reqHttp = {
                    method: 'GET',
                    url: baseUrl,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    }
                }
                $http(reqHttp).then(function(response) {
                        // console.log(response.data);
                        callback(true, response)
                    },
                    function(error) {
                        callback(false, error)
                    })
            },

            /*
             *
             * HTTTP POST
             * 
             */

            post: function(baseUrl, reqParam, callback) {

                var tokkenKey = KeyService.getConstantsKey().TOKKEN_KEY;
                var Token = StorageService.getItem(localStorageService, tokkenKey).access_token;

                var reqHttp = {
                    method: 'POST',
                    url: baseUrl,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Authorization': 'bearer ' + Token
                    },
                    data: APIDataParser.getParserData(reqParam)
                };
                $http(reqHttp).then(function(response) {
                        // console.log(response.data);
                        callback(true, response)
                    },
                    function(error) {
                        callback(false, error)
                    });

            },

            /*
             *
             * HTTTP POST-TOKEN
             * 
             */

            postToken: function(baseUrl, reqParam, callback) {

                var reqHttp = {
                    method: 'POST',
                    url: baseUrl,
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    },
                    data: APIDataParser.getParserData(reqParam)
                };
                $http(reqHttp).then(function(response) {
                        // console.log(response.data);
                        callback(true, response)
                    },
                    function(error) {
                        callback(false, error)
                    });

            },

            /*
             *
             * HTTTP POST-FORMDATA
             * 
             */

            postformData: function(baseUrl, formData, callback) {

                var tokkenKey = KeyService.getConstantsKey().TOKKEN_KEY;
                var Token = StorageService.getItem(localStorageService, tokkenKey).access_token;

                $http({
                    method: "POST",
                    url: baseUrl,
                    transformRequest: [],
                    headers: {
                        'Content-Type': undefined,
                        'Authorization': 'bearer ' + Token
                    },
                    data: formData
                }).then(function mySucces(response) {
                        // console.log(response.data);
                        callback(true, response)
                    },
                    function(error) {
                        callback(false, error)
                    });

            },

        }


    }
}());