(function () {
    'use strict';

    angular
        .module('app.HomePage')
        .controller('AddEditBusinessDialogController', AddEditBusinessDialogController);

    //====================  Inject   ====================//
    function AddEditBusinessDialogController(api, $scope, Constants, IsEdit, Obj, $state, $mdDialog, HTTP, $document, Dialog, localStorageService, StorageService) {

        //====================  Data   ====================//
        var vm = this;
        vm.IsEdit = IsEdit;
        vm.BusinessObj = {
            "BusinessID": null,
            "BusinessName": null,
            "BusinessDescription": null,
            "BusinessAddedBy": null,
            "BusinessUpdatedBy": null,
            "BusinessStatus": true
        }

        $scope.Loading = false;

        $scope.submitBtnActive = false;
        vm.initislError = false;

        // vm.campusInfo = StorageService.getItem(localStorageService, 'CAMPUS_INFO_KEY');

        //====================  Methods   ====================//
        vm.closeDialog = closeDialog;
        // vm.AddExpenseType = AddExpenseType;

        Init();

        //====================  Methods Definations   ====================//


        function Init() {


            if (IsEdit) {

                vm.BusinessObj = {
                    "BusinessID": Obj.BusinessID,
                    "BusinessName": Obj.BusinessName,
                    "BusinessDescription": Obj.BusinessDescription,
                    "BusinessAddedBy": Obj.BusinessAddedBy,
                    "BusinessUpdatedBy": Obj.BusinessUpdatedBy,
                    "BusinessStatus": Obj.BusinessStatus
                }

            } else {
                vm.BusinessObj = {
                    "BusinessID": null,
                    "BusinessName": null,
                    "BusinessDescription": null,
                    "BusinessAddedBy": null,
                    "BusinessUpdatedBy": null,
                    "BusinessStatus": true
                }
            }


            // GetCompaniesBySearchQueryAndCode(true);

        }



        // vm.AddEditOrDeleteCompanies = AddEditOrDeleteCompanies;
        // function AddEditOrDeleteCompanies() {

        //     $scope.submitBtnActive = true;
        //     vm.isLatest = false;
        //     vm.BaseURL = api.AddEditOrDeleteCompanies;
        //     console.log("CompanyObj", vm.CompanyObj);
        //     HTTP.post(vm.BaseURL, vm.CompanyObj, function (status, response) {
        //         if (status) {
        //             if (response.data != null) {
        //                 $scope.submitBtnActive = false;
        //                 if (IsEdit) {
        //                     Dialog.ok("Successfully Updated.");
        //                     $state.reload();
        //                     closeDialog();
        //                 } else {
        //                     if (response.data == "true") {
        //                         Dialog.ok("Successfully Added.");
        //                         $state.reload();
        //                         closeDialog();
        //                     }
        //                     else {
        //                         Dialog.ok("something went wrong");
        //                     }
        //                 }

        //             } else {

        //                 Dialog.ok("There was an uncaught error.");
        //                 $mdDialog.hide();
        //             }
        //         }
        //     });
        // }


        // vm.Companies = [];
        // vm.GetCompaniesBySearchQueryAndCode = GetCompaniesBySearchQueryAndCode;
        // function GetCompaniesBySearchQueryAndCode(IsFirstCall) {

        //     if (IsFirstCall == true) {

        //         vm.Pagenumber = 1;
        //         vm.Pagesize = 10;
        //         vm.Companies = [];
        //     } else {
        //         vm.Pagenumber = vm.Pagenumber + 1;
        //     }
        //     HTTP.get(api.GetCompaniesBySearchQueryAndCode + "?BusinessID=" + vm.Business.BusinessID + "&SearchQuery=" + null + "&Pagenumber=" + vm.Pagenumber + "&Pagesize=" + vm.Pagesize, function (status, response) {
        //         if (status) {
        //             $.each(response.data, function (i) {
        //                 vm.Companies.push(response.data[i]);
        //             });
        //         }
        //     })
        // }

        // vm.GetCompanyTypes = GetCompanyTypes;
        // function GetCompanyTypes(){
        //     HTTP.get(api.GetCompanyTypes, function (status, response) {
        //         if (status) {
        //             vm.CompanyTypes = response.data;
        //         }
        //     })
        // }
        //====================  Close Dialog   ====================//
        function closeDialog() {
            $mdDialog.hide();
        }



        // vm.AddEditCompaniesDialog = AddEditCompaniesDialog;
        // function AddEditCompaniesDialog(ev, IsEdit, Obj) {
        //     $mdDialog.show({
        //         controller: 'AddEditCompaniesDialogController',
        //         controllerAs: 'vm',
        //         templateUrl: 'app/main/Accounts/companies/add-edit-companies-dialog/add-edit-companies-dialog.html',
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


        vm.AddEditOrDeleteBusinesses = AddEditOrDeleteBusinesses;
        function AddEditOrDeleteBusinesses() {
            $scope.submitBtnActive = true;
            HTTP.post(api.AddEditOrDeleteBusinesses, vm.BusinessObj, function (status, respone) {
                if (status) {
                    $state.reload();
                    Dialog.ok("Successfully added")
                }
            })
        }


    }
})();