(function () {
    'use strict';

    angular
        .module('app.vouchers')
        .controller('VoucherAttachmentsDialogController', VoucherAttachmentsDialogController);

    //====================  Inject   ====================//
    function VoucherAttachmentsDialogController(api, $scope, Constants, Obj, $state, $mdDialog, HTTP, Dialog, localStorageService, StorageService) {

        //====================  Data   ====================//
        var vm = this;





        $scope.Loading = false;

        $scope.submitBtnActive = false;
        vm.initislError = false;

        //====================  Methods   ====================//
        vm.closeDialog = closeDialog;
        vm.UploadedFilePath = api.baseUrl + api.UploadedUserImagesUrl;

        Init();


        function Init() {
            GetSupportingDocumentsByTransactionID();
        }


        function GetSupportingDocumentsByTransactionID() {
            HTTP.get(api.GetSupportingDocumentsByTransactionID + "?TransactionID=" + Obj.TransactionID, function (status, response) {
                if (status) {
                    vm.Files = response.data;
                }
            });
        }


        //====================  Close Dialog   ====================//
        function closeDialog() {
            $mdDialog.hide();
        }
        // //====================  Methods Definations   ====================//

        // // vm.Months = ["January", "February", "March", "April", "May", "June", "July",
        // //     "August", "September", "October", "November", "December"]


        // vm.Months = [
        //     {
        //         id: 1,
        //         Month: "January",
        //     },
        //     {
        //         id: 2,
        //         Month: "February",
        //     },
        //     {
        //         id: 3,
        //         Month: "March",
        //     },
        //     {
        //         id: 4,
        //         Month: "April",
        //     },
        //     {
        //         id: 5,
        //         Month: "May",
        //     },
        //     {
        //         id: 6,
        //         Month: "June",
        //     },
        //     {
        //         id: 7,
        //         Month: "July",
        //     },
        //     {
        //         id: 8,
        //         Month: "August",
        //     },
        //     {
        //         id: 9,
        //         Month: "September",
        //     },
        //     {
        //         id: 10,
        //         Month: "October",
        //     },
        //     {
        //         id: 11,
        //         Month: "November",
        //     },
        //     {
        //         id: 12,
        //         Month: "December",
        //     }
        // ];

        // console.log("FinancialYearStartDate")
        // function Init() {


        //     GetFinancialYears();
        //     if (IsEdit) {

        //         vm.CompanyObj = {
        //             "CompanyID": Obj.CompanyID,
        //             "CompanyName": Obj.CompanyName,
        //             "CompanyDescription": Obj.CompanyDescription,
        //             "BusinessID": Obj.BusinessID,
        //             "CompanyTypeID": Obj.CompanyTypeID,
        //             "CompanyHomeCurrencyID": Obj.CompanyHomeCurrencyID,
        //             "CompanyFinancialYearID": Obj.CompanyFinancialYearID,
        //             "CompanyAddedBy": Obj.CompanyAddedBy,
        //             "CompanyUpdatedBy": Obj.CompanyUpdatedBy,
        //             "CompanyStatus": Obj.CompanyStatus,
        //             "FinancialYearID": Obj.FinancialYearID
        //         }

        //         vm.CompanyObj.FinancialYearStartDay = new Date(Obj.FinancialYearStartDate).getDate();
        //         vm.CompanyObj.FinancialYearEndDay = new Date(Obj.FinancialYearEndDate).getDate()


        //         vm.CompanyObj.FinancialYearStartMonth = new Date(Obj.FinancialYearStartDate).getMonth() + 1;
        //         vm.CompanyObj.FinancialYearEndMonth = new Date(Obj.FinancialYearEndDate).getMonth() + 1;
        //     } else {

        //         vm.CompanyObj = {

        //             "CompanyID": null,
        //             "CompanyName": null,
        //             "CompanyDescription": null,
        //             "BusinessID": (Obj == null ? null : Obj.BusinessID),
        //             "CompanyTypeID": null,
        //             "CompanyHomeCurrencyID": null,
        //             "CompanyFinancialYearID": null,
        //             "CompanyAddedBy": null,
        //             "CompanyUpdatedBy": null,
        //             "CompanyStatus": null

        //         }
        //     }

        //     GetCompanyTypes();
        //     GetCompanyHomeCurrencies();
        //     GetBusinessesBySearchQueryAndCode(true, null, null, null);

        // }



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


        // vm.GetCompanyHomeCurrencies = GetCompanyHomeCurrencies;
        // function GetCompanyHomeCurrencies() {

        //     HTTP.get(api.GetCompanyHomeCurrencies, function (status, response) {
        //         if (status) {
        //             vm.Currencies = response.data;
        //         }
        //     })
        // }

        // vm.GetCompanyTypes = GetCompanyTypes;
        // function GetCompanyTypes() {
        //     HTTP.get(api.GetCompanyTypes, function (status, response) {
        //         if (status) {
        //             vm.CompanyTypes = response.data;
        //         }
        //     })
        // }
        // //====================  Close Dialog   ====================//
        // function closeDialog() {
        //     $mdDialog.hide();
        // }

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


        // vm.FinanCialYear = [];
        // vm.GetFinancialYears = GetFinancialYears;
        // function GetFinancialYears() {
        //     var Url = api.GetFinancialYears;

        //     HTTP.get(Url, function (status, response) {
        //         vm.FinanCialYear = response.data;
        //     })
        // }

    }
})();