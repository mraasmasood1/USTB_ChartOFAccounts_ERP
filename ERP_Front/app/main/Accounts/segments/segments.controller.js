(function () {
    'use strict';
    angular
        .module('app.segments')
        .controller('SegmentsController', SegmentsController);

    /**@ INJECT */
    function SegmentsController(HTTP, $rootScope, StorageService, localStorageService, Constants, $scope, $mdDialog, $document, KeyService, api, Dialog, $http, $state) {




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
            GetSegmentsBySearchQueryAndCompanyID(null, true);
            GetBusinessesBySearchQueryAndCode(true, null, null);
        }




        vm.Segments = [];
        vm.GetSegmentsBySearchQueryAndCompanyID = GetSegmentsBySearchQueryAndCompanyID;
        function GetSegmentsBySearchQueryAndCompanyID(CompanyID, IsFirstCall) {

            if (IsFirstCall == true) {

                vm.Pagenumber = 1;
                vm.Pagesize = 200;
                vm.Segments = [];
            } else {
                vm.Pagenumber = vm.Pagenumber + 1;
            }
            HTTP.get(api.GetSegmentsBySearchQueryAndCompanyID + "?CompanyID=" + CompanyID + "&SearchQuery=" + null + "&Pagenumber=" + vm.Pagenumber + "&Pagesize=" + vm.Pagesize, function (status, response) {
                if (status) {
                    $.each(response.data, function (i) {
                        vm.Segments.push(response.data[i]);
                    });
                }
            })
        }


        //====================  Close Dialog   ====================//
        function closeDialog() {
            $mdDialog.hide();
        }

        vm.AddEditSegmentDialog = AddEditSegmentDialog;
        function AddEditSegmentDialog(ev, IsEdit, Obj) {
            $mdDialog.show({
                controller: 'AddEditSegmentDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/segments/add-edit-segments-dialog/add-edit-segments-dialog.html',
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

        // $rootScope.Uservalidation();
        //data
        // var vm = this;

        // Init();

        // function Init() {
        //     GetBusinessesBySearchQueryAndCode(true, null, null, null);
        // }

        // // vm.Print = Print;
        // // function Print(divName) {
        // //     var divText = null;
        // //     divText = document.getElementById(divName).outerHTML;
        // //     var myWindow = window.open('', '', '');
        // //     var doc = myWindow.document;
        // //     doc.open();
        // //     doc.write(divText);
        // //     doc.close();
        // // }
        // // vm.ExportToExcel = ExportToExcel;
        // // function ExportToExcel(tableId) {

        // //     var exportHref = Excel.tableToExcel(tableId, 'WireWorkbenchDataExport');
        // //     $timeout(function () { location.href = exportHref; }, 100);
        // // }


        // // vm.postSomthing = postSomthing;
        // // function postSomthing() {
        // //     // var url = api.baseUrl + api.AddStudentTypeIDByStudentIDAndSectionBatchID;
        // //     //  var reqObj = {};
        // //     // reqObj.StudentTypeID = 1;
        // //     // reqObj.StudentList = [];
        // //     // HTTP.post(url, reqObj, function (status, response) {
        // //     //     if (response.data == true) {
        // //     //         //Dialog.ok("Your Request is send Successfully");
        // //     //         $state.reload();
        // //     //     }
        // //     //     else {
        // //     //         Dialog.ok("Something went Wrong");
        // //     //     }
        // //     // })

        // // }







        // vm.Business = [];
        // vm.GetBusinessesBySearchQueryAndCode = GetBusinessesBySearchQueryAndCode;
        // function GetBusinessesBySearchQueryAndCode(IsFirstCall, BusinessCodeInteger, SearchQuery) {

        //     if (IsFirstCall == true) {
        //         vm.Business = [];
        //         vm.Pagenumber = 1;
        //         vm.Pagesize = 10000000;
        //     } else {
        //         vm.Pagenumber = vm.Pagenumber + 1;
        //     }
        //     var Url = api.GetBusinessesBySearchQueryAndCode + "?BusinessCodeInteger=" + BusinessCodeInteger +
        //         "&SearchQuery=" + SearchQuery +
        //         "&Pagenumber=" + vm.Pagenumber +
        //         "&Pagesize=" + vm.Pagesize;

        //     HTTP.get(Url, function (status, response) {
        //         $.each(response.data, function (i) {
        //             vm.Business.push(response.data[i]);
        //         })
        //     })
        // }

        // vm.AddEditBusinessAndCompanies = AddEditBusinessAndCompanies;

        // function AddEditBusinessAndCompanies(ev, IsEdit, Obj) {
        //     $mdDialog.show({
        //         controller: 'AddEditBusinessNadCompaniesDialogController',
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


        // vm.AddEditCompaniesDialog = AddEditCompaniesDialog;
        // function AddEditCompaniesDialog(ev,IsEdit,Obj) {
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


        // vm.ViewCompaniesByBusinessDialog = ViewCompaniesByBusinessDialog;
        // function ViewCompaniesByBusinessDialog(ev,IsEdit,Obj) {
        //     $mdDialog.show({
        //         controller: 'ViewCompaniesDialogController',
        //         controllerAs: 'vm',
        //         templateUrl: 'app/main/home-page/view-companies-dialog/view-companies-dialog.html',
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


        // vm.DeleteBusinesses = DeleteBusinesses;
        // function DeleteBusinesses(obj) {


        //     Dialog.confirm("are you sure?", function (IsConfirm) {
        //         if (IsConfirm) {
        //             obj.BusinessStatus = false;
        //             HTTP.post(api.AddEditOrDeleteBusinesses, obj, function (status, response) {
        //                 if (status) {
        //                     if (response.data != null) {
        //                         Dialog.ok("Successfully Updated.");
        //                         $state.reload();

        //                     } else {

        //                         Dialog.ok("There was an uncaught error.");
        //                         $mdDialog.hide();
        //                     }
        //                 }
        //             });
        //         }

        //     });


        // }

    }
})();