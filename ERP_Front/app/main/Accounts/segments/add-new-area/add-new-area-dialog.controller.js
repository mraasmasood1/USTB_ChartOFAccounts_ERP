(function() {
    'use strict';

    angular
        .module('app.segments')
        .controller('AddNewAeraDialogController', AddNewAeraDialogController);

    //====================  Inject   ====================//
    function AddNewAeraDialogController(api, $scope, $state, $window,Constants,$document, $mdDialog,HTTP,Dialog,$q, $http, $rootScope, APIDataParser, localStorageService, StorageService, KeyService, Notification, SweetAlert,CityID) {


        //====================  Data   ====================//
        var vm = this;
        vm.Area = {
            AreaTitle:null,
            CityID:CityID,
            Status: true
        }

        //Methods
        vm.closeDialog = closeDialog;
        vm.AddNewArea = AddNewArea;

        function closeDialog()
        {
            $mdDialog.hide();
        }


        vm.SearchAreasbyCityIDAndQuery = SearchAreasbyCityIDAndQuery;
        function SearchAreasbyCityIDAndQuery( query) {
            if (query != null && CityID != null) {
                var results = $q(function (resolve) {

                    vm.BaseURL = api.SearchAreasByQueryAndCityID + vm.Area.CityID + "&SearchQuery=" + query;
                    HTTP.get(vm.BaseURL, function (status, response) {
                        if (response.data == null) {
                            resolve([]);
                        } else {
                            resolve(response.data);
                        }
                    });
                });

                var deferred = $q.defer();
                deferred.resolve(results);
                return deferred.promise;
            }

        }

        function AddNewArea()
        {
            HTTP.post(api.AddEditOrDeleteArea,vm.Area,function(status,response){
                if(response.data)
                {
                    // closeDialog();
                    Dialog.ok("Area Added");
                }
            });
        }
    }
})();