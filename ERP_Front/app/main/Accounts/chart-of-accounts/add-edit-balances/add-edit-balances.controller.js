(function () {
    'use strict';

    angular
        .module('app.chartOfAccounts')
        .controller('AddEditBalancesDialogController', AddEditBalancesDialogController);

    //====================  Inject   ====================//
    function AddEditBalancesDialogController(api, $scope, Constants, Obj, $state, $mdDialog, HTTP, Dialog, localStorageService, StorageService) {

        //====================  Data   ====================//
        var vm = this;



        console.log(Obj);

        vm.AddEditOpeningBalanceObj = {
            "ChartOfAccountsID": Obj.ChartOfAccountsID,
            "ChartOfAccountsParentID": Obj.ChartOfAccountsParentID,
            "DebitAmount": Obj.OpenBlncDebAmnt,
            "CreditAmount": Obj.OpenBlncCrdAmnt,
            "IsOpenBlncAdded": false
        }

        $scope.Loading = false;

        $scope.submitBtnActive = false;
        vm.initislError = false;

        //====================  Methods   ====================//
        vm.closeDialog = closeDialog;
        vm.UploadedFilePath = api.baseUrl + api.UploadedUserImagesUrl;

        Init();


        function Init() {

            if(vm.AddEditOpeningBalanceObj.CreditAmount > 0 ){
                vm.IsdebitOrCredit = "credit";
                vm.AddEditOpeningBalanceObj.OpeningBalance = vm.AddEditOpeningBalanceObj.CreditAmount;
            }else {
                vm.IsdebitOrCredit = "debit";
                vm.AddEditOpeningBalanceObj.OpeningBalance = vm.AddEditOpeningBalanceObj.DebitAmount;
            }

            if ((vm.AddEditOpeningBalanceObj.DebitAmount == 0
                || vm.AddEditOpeningBalanceObj.DebitAmount == null )
                && (vm.AddEditOpeningBalanceObj.CreditAmount == 0
                || vm.AddEditOpeningBalanceObj.CreditAmount == null)) {

                vm.AddEditOpeningBalanceObj.IsOpenBlncAdded = false;
            } else {
                vm.AddEditOpeningBalanceObj.IsOpenBlncAdded = true;
            }
        }


        vm.AddEditOpeningBlnc = AddEditOpeningBlnc;
        function AddEditOpeningBlnc() {
            console.log(vm.AddEditOpeningBalanceObj);
            HTTP.post(api.AddEditOpeningBlnc, vm.AddEditOpeningBalanceObj, function (status, response) {
                if (status) {
                    // $state.reload()
                    closeDialog(vm.AddEditOpeningBalanceObj);
                    Dialog.ok("balance updated");
                }
            });
        }


        //====================  Close Dialog   ====================//
        function closeDialog(obj) {
            $mdDialog.hide(obj);
        }


        vm.SetOpeningBalanceDebitOrCredit = SetOpeningBalanceDebitOrCredit;
        function SetOpeningBalanceDebitOrCredit() {
            if (vm.IsdebitOrCredit == "debit") {
                vm.AddEditOpeningBalanceObj.DebitAmount = angular.copy(vm.AddEditOpeningBalanceObj.OpeningBalance);
                vm.AddEditOpeningBalanceObj.CreditAmount = 0;

            } else {
                vm.AddEditOpeningBalanceObj.DebitAmount = 0
                vm.AddEditOpeningBalanceObj.CreditAmount = angular.copy(vm.AddEditOpeningBalanceObj.OpeningBalance);
            }
        }

    }
})();