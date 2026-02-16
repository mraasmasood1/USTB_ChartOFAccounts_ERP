(function () {
    'use strict';
    angular
        .module('app.companies')
        .controller('CompaniesController', CompaniesController);

    /**@ INJECT */
    function CompaniesController(HTTP, $rootScope, StorageService, localStorageService, Constants, $scope, $mdDialog, $document, KeyService, api, Dialog, $http, $state) {




        var vm = this;
        // vm.Business = Obj;


        $scope.Loading = false;

        $scope.submitBtnActive = false;
        vm.initislError = false;


        //====================  Methods   ====================//
        vm.closeDialog = closeDialog;

        Init();

        //====================  Methods Definations   ====================//


        function Init() {
            GetCompaniesBySearchQueryAndCode(null, true);
            GetBusinessesBySearchQueryAndCode(true, null, null);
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


        //====================  Close Dialog   ====================//
        function closeDialog() {
            $mdDialog.hide();
        }



        vm.AddEditCompaniesDialog = AddEditCompaniesDialog;
        function AddEditCompaniesDialog(ev, IsEdit, Obj) {
            $mdDialog.show({
                controller: 'AddEditCompaniesDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/companies/add-edit-companies-dialog/add-edit-companies-dialog.html',
                parent: angular.element($document.body),
                targetEvent: ev,
                fullscreen: true,
                multiple: true,
                clickOutsideToClose: false,
                locals: {
                    event: ev,
                    IsEdit: IsEdit,
                    Obj: Obj
                }
            });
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



        vm.DeleteCompany = DeleteCompany;
        function DeleteCompany(obj) {

            console.log(obj);
            Dialog.confirm("are you sure?", function (IsConfirm) {
                if (IsConfirm) {
                    obj.CompanyStatus = false;
                    obj.FinancialYearStartDay = new Date(obj.FinancialYearStartDate).getDate();
                    obj.FinancialYearEndDay = new Date(obj.FinancialYearEndDate).getDate()
    
    
                    obj.FinancialYearStartMonth = new Date(obj.FinancialYearStartDate).getMonth() + 1;
                    obj.FinancialYearEndMonth = new Date(obj.FinancialYearEndDate).getMonth() + 1;
                    
                    vm.BaseURL = api.AddEditOrDeleteCompanies;
                    console.log("CompanyObj", obj);
                    HTTP.post(vm.BaseURL, obj, function (status, response) {
                        if (status) {
                            if (response.data != null) {
                                $scope.submitBtnActive = false;

                                Dialog.ok("Successfully deleted.");
                                $state.reload();
                                closeDialog();


                            } else {

                                Dialog.ok("There was an uncaught error.");
                                $mdDialog.hide();
                            }
                        }
                    });


                    // HTTP.post(api.AddEditOrDeleteBusinesses, obj, function (status, response) {
                    //     if (status) {
                    //         if (response.data != null) {
                    //             Dialog.ok("Successfully Updated.");
                    //             $state.reload();

                    //         } else {

                    //             Dialog.ok("There was an uncaught error.");
                    //             $mdDialog.hide();
                    //         }
                    //     }
                    // });
                }

            });


        }

      

    }
})();