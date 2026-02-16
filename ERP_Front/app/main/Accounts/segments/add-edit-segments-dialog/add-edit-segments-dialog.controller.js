(function () {
    'use strict';

    angular
        .module('app.segments')
        .controller('AddEditSegmentDialogController', AddEditSegmentDialogController);

    //====================  Inject   ====================//
    function AddEditSegmentDialogController(api, $scope, event, Constants, IsEdit, Obj, $q, $http, $state, $mdDialog, HTTP, $document, Dialog, localStorageService, StorageService) {

        //====================  Data   ====================//
        var vm = this;


        vm.IsEdit = IsEdit;

        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();

        vm.BusinessID = null;
        vm.SegmentID = null;

        console.log(vm.UserInfoObj);
        $scope.Loading = false;

        $scope.submitBtnActive = false;
        vm.initislError = false;
        // vm.Actions = {
        //     "DETAILS": "DETAILS",
        //     "EDIT": "EDIT",
        //     "OLD_ADMISSION": "OLD_ADMISSION",
        //     "NEW_ADMISSION": "NEW_ADMISSION", // INQUIRY only
        //     "PREE_ADMISSION_FORM": "PREE_ADMISSION_FORM",
        //     "REGULAR_ADMISSION_FORM": "REGULAR_ADMISSION_FORM",
        //     "SHORT_ADMISSION_FORM": "SHORT_ADMISSION_FORM",
        //     "PREE_TO_REGULAR_FORM": "PREE_TO_REGULAR_FORM",
        //     "STUDENT_TO_DETAILS": "STUDENT_TO_DETAILS",
        // }

        //====================  Methods   ====================//
        vm.closeDialog = closeDialog;

        Init();

        //====================  Methods Definations   ====================//

        // vm.Months = ["January", "February", "March", "April", "May", "June", "July",
        //     "August", "September", "October", "November", "December"]


        vm.Months = [
            {
                id: 1,
                Month: "January",
            },
            {
                id: 2,
                Month: "February",
            },
            {
                id: 3,
                Month: "March",
            },
            {
                id: 4,
                Month: "April",
            },
            {
                id: 5,
                Month: "May",
            },
            {
                id: 6,
                Month: "June",
            },
            {
                id: 7,
                Month: "July",
            },
            {
                id: 8,
                Month: "August",
            },
            {
                id: 9,
                Month: "September",
            },
            {
                id: 10,
                Month: "October",
            },
            {
                id: 11,
                Month: "November",
            },
            {
                id: 12,
                Month: "December",
            }
        ];


        function Init() {


            switch (vm.UserInfoObj.UserTypeID) {

                case vm.UserTypes.APPROVER:
                case vm.UserTypes.PREPARER:
                case vm.UserTypes.AUDIT:
                case vm.UserTypes.REVIEWER:

                    vm.SegmentID = vm.UserInfoObj.SegmentID
                    break;

                default:
                    break;
            }

            if (IsEdit) {

                vm.SegmentObj = {
                    "SegmentID": Obj.SegmentID,
                    "SegmentName": Obj.SegmentName,
                    "SegmentDescription": Obj.SegmentDescription,
                    "CompanyID": Obj.CompanyID,
                    "SegmentImage": Obj.SegmentImage,
                    "SegmentEmail": Obj.SegmentEmail,
                    "SegmentContactPerson": Obj.SegmentContactPerson,
                    "SegmentContactPhone": Obj.SegmentContactPhone,
                    "SegmentFax": Obj.SegmentFax,
                    "SegmentNTN": Obj.SegmentNTN,
                    "SegmentCNIC": Obj.SegmentCNIC,
                    "SegmentAddedBy": Obj.SegmentAddedBy,
                    "SegmentyUpdatedBy": Obj.SegmentyUpdatedBy,
                    "SegmentStatus": Obj.SegmentStatus,
                    "SegmentContactsList": angular.copy(Obj.SegmentContactsList),
                    "SegmentAddressesList": angular.copy(Obj.SegmentAddressesList),
                    "TransactionUpdatedBy": vm.UserInfoObj.AspNetUserID,
                }

            } else {

                vm.SegmentObj = {
                    "SegmentID": null,
                    "SegmentName": null,
                    "SegmentDescription": null,
                    "CompanyID": null,
                    "SegmentImage": null,
                    "SegmentEmail": null,
                    "SegmentContactPerson": null,
                    "SegmentContactPhone": null,
                    "SegmentFax": null,
                    "SegmentNTN": null,
                    "SegmentCNIC": null,
                    "SegmentAddedBy": vm.UserInfoObj.AspNetUserID,
                    "SegmentyUpdatedBy": null,
                    "SegmentStatus": null,
                    "SegmentContactsList": [],
                    "SegmentAddressesList": []
                }




            }

            GetCompanyTypes();
            GetCompanyHomeCurrencies();
            GetBusinessesBySearchQueryAndCode(true, null, null, null);
            // GetCompaniesBySearchQueryAndCode(null, true);
            GetCountriesData();
        }


        vm.AddOrRemoveContact = AddOrRemoveContact;
        function AddOrRemoveContact(IsAdd, Index) {


            if (IsAdd) {
                vm.SegmentObj.SegmentContactsList.push({
                    "SegmentContactID": null,
                    "SegmentContactPhone": null,
                })
            } else {
                vm.SegmentObj.SegmentContactsList.splice(Index, 1);
            }

        }

        vm.AddOrRemoveAddress = AddOrRemoveAddress;
        function AddOrRemoveAddress(IsAdd, Index) {


            if (IsAdd) {
                vm.SegmentObj.SegmentAddressesList.push({
                    "SegmentAddressID": null,
                    "SegmentID": null,
                    "SegmentCountryID": null,
                    "CountryTitle": null,
                    "SegmentStateID": null,
                    "StateTitle": null,
                    "SegmentCityID": null,
                    "CityTitle": null,
                    "SegmentAreaID": null,
                    "AreaTitle": null,
                    "SegmentStreetAddress": null,
                    "SegmentZipCode": null,
                    "SegmentContactPerson": null,
                    "SegmentContactPhone": null,
                    "SegmentFax": null,
                    "SegmentNTN": null,
                    "SegmentCNIC": null,
                    "SegmentAddressAddedBy": null,
                    "SegmentAddressUpdatedBy": null,
                    "SegmentAddressStatus": true
                })
            } else {
                vm.SegmentObj.SegmentAddressesList.splice(Index, 1);
            }

        }


        vm.AddEditOrDeleteSegments = AddEditOrDeleteSegments;
        function AddEditOrDeleteSegments() {

            $scope.submitBtnActive = true;
            vm.isLatest = false;
            vm.BaseURL = api.AddEditOrDeleteSegments;
            console.log("SegmentObj", vm.SegmentObj);
            HTTP.post(vm.BaseURL, vm.SegmentObj, function (status, response) {
                if (status) {
                    if (response.data != null) {
                        $scope.submitBtnActive = false;
                        if (IsEdit) {
                            Dialog.ok("Successfully Updated.");
                            $state.reload();
                            closeDialog();
                        } else {
                            if (response.data == "true") {
                                Dialog.ok("Successfully Added.");
                                $state.reload();
                                closeDialog();
                            }
                            else {
                                Dialog.ok("something went wrong");
                            }
                        }

                    } else {

                        Dialog.ok("There was an uncaught error.");
                        $mdDialog.hide();
                    }
                }
            });
        }


        vm.Companies = [];
        vm.GetCompaniesBySearchQueryAndCode = GetCompaniesBySearchQueryAndCode;
        function GetCompaniesBySearchQueryAndCode(BusinessID, IsFirstCall) {



            if (IsFirstCall == true) {

                vm.Pagenumber = 1;
                vm.Pagesize = 200;
                vm.Companies = [];
            } else {
                vm.Pagenumber = vm.Pagenumber + 1;
            }
            HTTP.get(api.GetCompaniesBySearchQueryAndCode + "?BusinessID=" + BusinessID + "&SearchQuery=" + null + "&Pagenumber=" + vm.Pagenumber + "&Pagesize=" + vm.Pagesize, function (status, response) {
                if (status) {
                    $.each(response.data, function (i) {
                        vm.Companies.push(response.data[i]);
                    });
                }
            })
        }

        vm.GetCompanyHomeCurrencies = GetCompanyHomeCurrencies;
        function GetCompanyHomeCurrencies() {

            HTTP.get(api.GetCompanyHomeCurrencies, function (status, response) {
                if (status) {
                    vm.Currencies = response.data;
                }
            })
        }

        vm.GetCompanyTypes = GetCompanyTypes;
        function GetCompanyTypes() {
            HTTP.get(api.GetCompanyTypes, function (status, response) {
                if (status) {
                    vm.CompanyTypes = response.data;
                }
            })
        }
        //====================  Close Dialog   ====================//
        function closeDialog() {
            $mdDialog.hide();
        }

        vm.Business = [];
        vm.GetBusinessesBySearchQueryAndCode = GetBusinessesBySearchQueryAndCode;
        function GetBusinessesBySearchQueryAndCode(IsFirstCall, BusinessCodeInteger, SearchQuery) {

            if (IsFirstCall == true) {
                vm.Business = [];
                vm.Pagenumber = 1;
                vm.Pagesize = 10000000;
            } else {
                vm.Pagenumber = vm.Pagenumber + 1;
            }
            var Url = api.GetBusinessesBySearchQueryAndCode + "?BusinessCodeInteger=" + BusinessCodeInteger +
                "&SearchQuery=" + SearchQuery +
                "&Pagenumber=" + vm.Pagenumber +
                "&Pagesize=" + vm.Pagesize;

            HTTP.get(Url, function (status, response) {
                $.each(response.data, function (i) {
                    vm.Business.push(response.data[i]);
                })
            })
        }



        vm.GetCountriesData = GetCountriesData;
        function GetCountriesData() {
            return $q(function (resolve, reject) {

                //   HTTP.get()
                $http({
                    method: "GET",
                    url: api.GetCountries + "?SearchQuery=" + null,
                    headers: {
                        'Authorization': 'bearer ' + StorageService.getItem(localStorageService, 'TOKKEN_KEY').access_token
                    }
                }).then(function mySucces(response) {
                    vm.countriesData = response.data;
                    GetStates(vm.countriesData[0].CountryID);
                    // vm.studentQuery.PresentAddressCountryID = vm.countriesData[0].CountryID;
                    // vm.studentQuery.PermanentAddressCountryID = vm.countriesData[0].CountryID;
                    resolve();
                }, function myError(err) {
                    reject();
                });
            });
        }


        vm.GetStates = GetStates;
        function GetStates(CountryID) {
            return $q(function (resolve, reject) {
                $http({
                    method: "GET",
                    url: api.GetStates + "?CountryID=" + CountryID + "&SearchQuery=" + null,
                    headers: {
                        'Authorization': 'bearer ' + StorageService.getItem(localStorageService, 'TOKKEN_KEY').access_token
                    }
                }).then(function mySucces(response) {
                    vm.stateList = response.data;
                    // vm.studentQuery.PresentAddressStateID = vm.stateList[1].StateID;
                    // vm.studentQuery.PermanentAddressStateID = vm.stateList[1].StateID;
                    // GetCitiesByStateID(vm.studentQuery.PresentAddressStateID);

                    //vm.studentQuery.PresentAddressCityID
                    resolve();
                }, function myError(err) {
                    reject();
                });
            });
        }

        vm.GetCitiesByStateID = GetCitiesByStateID;
        function GetCitiesByStateID(StateID) {
            if (StateID != null) {
                return $q(function (resolve, reject) {
                    $http({
                        method: "GET",
                        url: api.GetCitiesByStateID + "?StateID=" + StateID + "&SearchQuery=" + null,
                        headers: {
                            'Authorization': 'bearer ' + StorageService.getItem(localStorageService, 'TOKKEN_KEY').access_token
                        }
                    }).then(function mySucces(response) {
                        vm.cityList = response.data;
                        resolve();
                    }, function myError(err) {
                        reject();
                    });
                });
            }

        }



        vm.SearchAreasbyCityIDAndQuery = SearchAreasbyCityIDAndQuery;
        function SearchAreasbyCityIDAndQuery(CityID, query, IsCallSetPresentSelectedOBJ, index) {
            if (query != null && CityID != null) {
                var results = $q(function (resolve) {

                    vm.BaseURL = api.GetAreasByCityID + "?CityID=" + CityID + "&SearchQuery=" + query;
                    HTTP.get(vm.BaseURL, function (status, response) {
                        if (response.data == null) {

                            resolve([]);

                        } else {
                            if (IsCallSetPresentSelectedOBJ) {

                                vm.SegmentObj.SegmentAddressesList[index].AddressAreaSelectedObj = {
                                    AreaTitle: vm.SegmentObj.SegmentAddressesList[index].AreaTitle,
                                    AreaID: vm.SegmentObj.SegmentAddressesList[index].AreaID
                                }

                                SetPresentSelectedOBJ(null, index);
                            }
                            resolve(response.data);
                        }
                    });
                });

                var deferred = $q.defer();
                deferred.resolve(results);
                return deferred.promise;
            }
        }


        vm.AddNewArea = AddNewArea;
        function AddNewArea(CityID, ev) {
            $mdDialog.show({
                controller: 'AddNewAeraDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/segments/add-new-area/add-new-area-dialog.html',
                parent: angular.element($document.body),
                targetEvent: ev,
                fullscreen: true,
                multiple: true,
                clickOutsideToClose: false,
                locals: {
                    CityID: CityID
                }
            });
        }


        vm.SetPresentSelectedOBJ = SetPresentSelectedOBJ;
        function SetPresentSelectedOBJ(Obj, index) {

            try {
                console.log(vm.SegmentObj.SegmentAddressesList[index].AddressAreaSelectedObj);
                vm.SegmentObj.SegmentAddressesList[index].AddressAreaSearchText = vm.SegmentObj.SegmentAddressesList[index].AddressAreaSelectedObj.AreaTitle;
                vm.SegmentObj.SegmentAddressesList[index].SegmentAreaID = vm.SegmentObj.SegmentAddressesList[index].AddressAreaSelectedObj.AreaID;
            } catch (error) {

            }

        }


        // vm.AddEditSegmentDialog = AddEditSegmentDialog;
        // function AddEditSegmentDialog(ev, IsEdit, Obj) {
        //     $mdDialog.show({
        //         controller: 'AddNewAeraDialogController',
        //         controllerAs: 'vm',
        //         templateUrl: 'app/main/segments/add-new-area/add-new-area-dialog.html',
        //         parent: angular.element($document.body),
        //         targetEvent: ev,
        //         fullscreen: true,
        //         multiple: true,
        //         clickOutsideToClose: false,
        //         locals: {
        //             event: ev,
        //             IsEdit: IsEdit,
        //             Obj: Obj
        //         }
        //     });
        // }
    }
})();