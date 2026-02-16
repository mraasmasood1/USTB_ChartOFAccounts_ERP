(function () {
    'use strict';

    angular
        .module('app.currency')
        .controller('AddEditCurrencyDialogController', AddEditCurrencyDialogController);

    //====================  Inject   ====================//
    function AddEditCurrencyDialogController(api, $scope, Constants, IsEdit, Obj, $state, $mdDialog, HTTP, Dialog, localStorageService, StorageService) {

        //====================  Data   ====================//
        var vm = this;

        console.log("OKOKOKOKOK ")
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

                vm.CurrenciesObj = {
                    "CompanyHomeCurrencyID": Obj.CompanyHomeCurrencyID,
                    "CompanyHomeCurrencyTitle": Obj.CompanyHomeCurrencyTitle,
                    "CompanyHomeCurrencyAddedBy": Obj.CompanyHomeCurrencyAddedBy,
                    "CompanyHomeCurrencyUpdatedBy": Obj.CompanyHomeCurrencyUpdatedBy,
                    "CompanyHomeCurrencyStatus": Obj.CompanyHomeCurrencyStatus
                }
            } else {

                vm.CurrenciesObj = {
                    "CompanyHomeCurrencyID": null,
                    "CompanyHomeCurrencyTitle": null,
                    "CompanyHomeCurrencyAddedBy": null,
                    "CompanyHomeCurrencyUpdatedBy": null,
                    "CompanyHomeCurrencyStatus": null
                }
            }
        }



        vm.AddEditOrDeleteCompanyHomeCurrencies = AddEditOrDeleteCompanyHomeCurrencies;
        function AddEditOrDeleteCompanyHomeCurrencies() {

            console.log("OKOKOKOKOK ")
            $scope.submitBtnActive = true;
            vm.isLatest = false;
            vm.BaseURL = api.AddEditOrDeleteCompanyHomeCurrencies;
            console.log("CurrenciesObj", vm.CurrenciesObj);
            HTTP.post(vm.BaseURL, vm.CurrenciesObj, function (status, response) {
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