(function () {
    'use strict';
    angular
        .module('app.companyType')
        .controller('CompanyTypesController', CompanyTypesController);

    /**@ INJECT */
    function CompanyTypesController(HTTP, $rootScope, StorageService, localStorageService, Constants, $mdDialog, $document, KeyService, api, Dialog, $http, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;

        Init();

        function Init() {
            GetCompanyTypes();
        }

        // vm.Print = Print;
        // function Print(divName) {
        //     var divText = null;
        //     divText = document.getElementById(divName).outerHTML;
        //     var myWindow = window.open('', '', '');
        //     var doc = myWindow.document;
        //     doc.open();
        //     doc.write(divText);
        //     doc.close();
        // }
        // vm.ExportToExcel = ExportToExcel;
        // function ExportToExcel(tableId) {

        //     var exportHref = Excel.tableToExcel(tableId, 'WireWorkbenchDataExport');
        //     $timeout(function () { location.href = exportHref; }, 100);
        // }


        // vm.postSomthing = postSomthing;
        // function postSomthing() {
        //     // var url = api.baseUrl + api.AddStudentTypeIDByStudentIDAndSectionBatchID;
        //     //  var reqObj = {};
        //     // reqObj.StudentTypeID = 1;
        //     // reqObj.StudentList = [];
        //     // HTTP.post(url, reqObj, function (status, response) {
        //     //     if (response.data == true) {
        //     //         //Dialog.ok("Your Request is send Successfully");
        //     //         $state.reload();
        //     //     }
        //     //     else {
        //     //         Dialog.ok("Something went Wrong");
        //     //     }
        //     // })

        // }







        vm.CompanyTypes = [];
        vm.GetCompanyTypes = GetCompanyTypes;
        function GetCompanyTypes() {

            HTTP.get(api.GetCompanyTypes, function (status, response) {
                if (status) {
                    vm.CompanyTypes = response.data;
                }
            })
        }

        vm.AddEditOrDeleteCompanyTypes = AddEditOrDeleteCompanyTypes;

        function AddEditOrDeleteCompanyTypes(ev, IsEdit, Obj) {
            $mdDialog.show({
                controller: 'AddEditCompanyTypesDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/company-types/company-types-dialog/add-edit-currency-dialog.html',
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


        // vm.AddEditCompaniesDialog = AddEditCompaniesDialog;
        // function AddEditCompaniesDialog(ev, IsEdit, Obj) {
        //     $mdDialog.show({
        //         controller: 'AddEditCompaniesDialogController',
        //         controllerAs: 'vm',


        //         templateUrl: 'app/main/home-page/add-edit-companies-dialog/add-edit-companies-dialog.html',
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


        vm.DeleteCompanyTypes = DeleteCompanyTypes;
        function DeleteCompanyTypes(obj) {


            Dialog.confirm("are you sure?", function (IsConfirm) {
                if (IsConfirm) {
                    obj.CompanyTypeStatus = false;
                    HTTP.post(api.AddEditOrDeleteCompanyTypes, obj, function (status, response) {
                        if (status) {
                            if (response.data != null) {
                                Dialog.ok("Successfully Updated.");
                                $state.reload();

                            } else {

                                Dialog.ok("There was an uncaught error.");
                                $mdDialog.hide();
                            }
                        }
                    });
                }

            });


        }

    }
})();