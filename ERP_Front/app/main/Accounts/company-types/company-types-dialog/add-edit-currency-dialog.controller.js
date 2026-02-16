(function () {
    'use strict';

    angular
        .module('app.currency')
        .controller('AddEditCompanyTypesDialogController', AddEditCompanyTypesDialogController);

    //====================  Inject   ====================//
    function AddEditCompanyTypesDialogController(api, $scope, Constants, IsEdit, Obj, $state, $mdDialog, HTTP, Dialog, localStorageService, StorageService) {

        //====================  Data   ====================//
        var vm = this;


        vm.IsEdit = IsEdit;
        $scope.Loading = false;
        $scope.submitBtnActive = false;
        vm.initislError = false;

        //====================  Methods   ====================//
        vm.closeDialog = closeDialog;
        // vm.AddExpenseType = AddExpenseType;

        Init();

        //====================  Methods Definations   ====================//


        function Init() {



            if (IsEdit) {

                vm.CompanyTypeObj = {
                    "CompanyTypeID": Obj.CompanyTypeID,
                    "CompanyTypeTitle": Obj.CompanyTypeTitle,
                    "CompanyTypeAddedBy": Obj.CompanyTypeAddedBy,
                    "CompanyTypeUpdatedBy": Obj.CompanyTypeUpdatedBy,
                    "CompanyTypeStatus":  Obj.CompanyTypeStatus,
                }
            } else {

                vm.CompanyTypeObj = {
                    "CompanyTypeID": null,
                    "CompanyTypeTitle": null,
                    "CompanyTypeAddedBy": null,
                    "CompanyTypeUpdatedBy": null,
                    "CompanyTypeStatus": null
                }

            }


        }



        vm.AddEditOrDeleteCompanyTypes = AddEditOrDeleteCompanyTypes;
        function AddEditOrDeleteCompanyTypes() {

            $scope.submitBtnActive = true;
            vm.isLatest = false;
            vm.BaseURL = api.AddEditOrDeleteCompanyTypes;
            console.log("CompanyTypeObj", vm.CompanyTypeObj);
            HTTP.post(vm.BaseURL, vm.CompanyTypeObj, function (status, response) {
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

        //====================  Close Dialog   ====================//
        function closeDialog() {
            $mdDialog.hide();
        }




    }
})();