(function () {
    'use strict';
    angular
        .module('app.HomePage')
        .controller('HomePageController', HomePageController);

    /**@ INJECT */
    function HomePageController(HTTP, $rootScope, StorageService, localStorageService, Constants, $mdDialog, $document, KeyService, api, Dialog, $http, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;

        Init();

        function Init() {
            GetBusinessesBySearchQueryAndCode(true, null, null, null);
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

        vm.AddEditBusinessAndCompanies = AddEditBusinessAndCompanies;

        function AddEditBusinessAndCompanies(ev, IsEdit, Obj) {
            $mdDialog.show({
                controller: 'AddEditBusinessDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/home-page/add-edit-business/add-edit-business-dialog.html',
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


        vm.AddEditCompaniesDialog = AddEditCompaniesDialog;
        function AddEditCompaniesDialog(ev,IsEdit,Obj) {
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


        vm.ViewCompaniesByBusinessDialog = ViewCompaniesByBusinessDialog;
        function ViewCompaniesByBusinessDialog(ev,IsEdit,Obj) {
            $mdDialog.show({
                controller: 'ViewCompaniesDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/home-page/view-companies-dialog/view-companies-dialog.html',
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


        vm.DeleteBusinesses = DeleteBusinesses;
        function DeleteBusinesses(obj) {


            Dialog.confirm("are you sure?", function (IsConfirm) {
                if (IsConfirm) {
                    obj.BusinessStatus = false;
                    HTTP.post(api.AddEditOrDeleteBusinesses, obj, function (status, response) {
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