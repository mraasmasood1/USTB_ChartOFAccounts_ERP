(function () {
    'use strict';
    angular
        .module('app.currency')
        .controller('CurrencyController', CurrencyController);

    /**@ INJECT */
    function CurrencyController(HTTP, $rootScope, StorageService, localStorageService, Constants, $mdDialog, $document, KeyService, api, Dialog, $http, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;

        Init();

        function Init() {
            GetCompanyHomeCurrencies();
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







        // vm.Business = [];
        vm.GetCompanyHomeCurrencies = GetCompanyHomeCurrencies;
        function GetCompanyHomeCurrencies() {

            // if (IsFirstCall == true) {
            //     vm.Business = [];
            //     vm.Pagenumber = 1;
            //     vm.Pagesize = 10000000;
            // } else {
            //     vm.Pagenumber = vm.Pagenumber + 1;
            // }
            // var Url = api.GetCompanyHomeCurrencies + "?BusinessCodeInteger=" + BusinessCodeInteger +
            //     "&SearchQuery=" + SearchQuery +
            //     "&Pagenumber=" + vm.Pagenumber +
            //     "&Pagesize=" + vm.Pagesize;

            HTTP.get(api.GetCompanyHomeCurrencies, function (status, response) {
                vm.Currency = response.data;
                // $.each(response.data, function (i) {
                //     vm.Business.push(response.data[i]);
                // })
            })
        }

        // vm.AddEditCurrencyDialog = AddEditCurrencyDialog;

        // function AddEditCurrencyDialog(ev, IsEdit, Obj) {
        //     $mdDialog.show({
        //         controller: 'AddEditCurrencyDialogController',
        //         controllerAs: 'vm',
        //         templateUrl: 'app/main/home-page/add-edit-business-and-companies-dialog/add-edit-business-and-companies-dialog.html',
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


        vm.AddEditCurrencyDialog = AddEditCurrencyDialog;
        function AddEditCurrencyDialog(ev, IsEdit, Obj) {
            console.log(IsEdit)
            $mdDialog.show({
                controller: 'AddEditCurrencyDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/currency/add-edit-currency-dialog/add-edit-currency-dialog.html',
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


        vm.DeleteCurrency = DeleteCurrency;
        function DeleteCurrency(obj) {

            Dialog.confirm("are you sure?", function (IsConfirm) {
                if (IsConfirm) {
                    obj.CompanyHomeCurrencyStatus = false;
                    HTTP.post(api.AddEditOrDeleteCompanyHomeCurrencies, obj, function (status, response) {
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