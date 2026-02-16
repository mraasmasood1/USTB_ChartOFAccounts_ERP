
(function () {
    'use strict';
    angular
        .module('app.vouchers')
        .controller('VouchersController', VouchersController);

    /**@ INJECT */
    function VouchersController(HTTP, $rootScope, StorageService, localStorageService, Constants, $mdDialog, $document, KeyService, api, Dialog, $http, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;

        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();

        vm.BusinessID = null;
        vm.CompanyID = null;
        vm.SegmentID = null;

        // vm.BusinessID = vm.UserInfoObj.BusinessID;
        // vm.CompanyID = vm.UserInfoObj.CompanyID;
        // vm.SegmentID = vm.UserInfoObj.SegmentID;

        vm.FinancialYearID = null;
        Init();

        function Init() {
            vm.TransactionApprovalTypeID = 1;
            switch (vm.UserInfoObj.UserTypeID) {

                case vm.UserTypes.APPROVER:
                case vm.UserTypes.PREPARER:
                case vm.UserTypes.AUDIT:
                case vm.UserTypes.REVIEWER:

                    // vm.SegmentID = vm.UserInfoObj.SegmentID
                    break;
                case vm.UserTypes.MASTER:
                    vm.SegmentID = null;
                    vm.BusinessID = null;
                    vm.CompanyID = null;
                    break;

                default:
                    break;
            }

            GetVoucherTypes();
            GetFinancialYears();
            // GetTransactions(true, null, null, vm.CompanyID, vm.SegmentID, null, null,vm.FinancialYearID);
            GetBusinessesBySearchQueryAndCode(true, null, null)
        }



        vm.AddEditVouchers = AddEditVouchers;

        function AddEditVouchers(ev, IsEdit, Obj) {

            Constants.setObjByKey("DataObj", Obj)
            $state.go('app.AddEditVoucher', { 'isedit': 1 })
        }

        vm.GetVoucherTypes = GetVoucherTypes;
        function GetVoucherTypes() {
            HTTP.get(api.GetVoucherTypes, function (status, response) {
                if (status) {
                    vm.VoucherTypes = response.data;
                }
            });
        }

        vm.GetTransactions = GetTransactions;
        vm.TransactionList = [];
        function GetTransactions(IsFirst, TransactionTypeID, VoucherTypeID, CompanyID, SegmentID, VoucherDate, SearchQuery, FinancialYearID) {

            if (IsFirst) {
                vm.Pagenumber = 1;
                vm.Pagesize = 20;
                vm.TransactionList = [];
            } else {
                vm.Pagenumber = vm.Pagenumber + 1
            }

            vm.IsLoading = true;
            vm.BaseURL = api.GetTransactions
                + "?TransactionTypeID=" + TransactionTypeID
                + "&VoucherTypeID=" + VoucherTypeID
                + "&BusinessID=" + vm.BusinessID
                + "&CompanyID=" + CompanyID
                + "&SegmentID=" + SegmentID
                + "&VoucherDate=" + VoucherDate
                + "&SearchQuery=" + SearchQuery
                + "&FinancialYearID=" + FinancialYearID
                + "&TransactionApprovalTypeID=" + vm.TransactionApprovalTypeID
                + "&Pagenumber=" + vm.Pagenumber
                + "&Pagesize=" + vm.Pagesize
            console.log("dssfsdf")
            HTTP.get(vm.BaseURL, function (status, response) {
                if (status) {
                    vm.IsLoading = false;
                    $.each(response.data, function (i) {
                        if (vm.UserInfoObj.UserTypeID == vm.UserTypes.PREPARER) {
                            if (response.data[i].ReviewerApprovalTypeID == 3) {
                                response.data[i].IsEditAble = true;
                            }
                        } else if (vm.UserInfoObj.UserTypeID == vm.UserTypes.REVIEWER) {
                            if (response.data[i].ApproverApprovalTypeID == 3) {
                                response.data[i].IsEditAble = true;
                            }
                        } else if (vm.UserInfoObj.UserTypeID == vm.UserTypes.APPROVER) {
                            if (response.data[i].AuditApprovalTypeID == 3) {
                                response.data[i].IsEditAble = true;
                            }
                        } else if (vm.UserInfoObj.UserTypeID == vm.UserTypes.AUDIT) {
                            response.data[i].IsEditAble = false;
                        }

                        response.data[i].ID = i;
                        vm.TransactionList.push(response.data[i]);
                    })
                    console.log(vm.TransactionList);
                }
            });
        }


        vm.VoucherDetails = VoucherDetails;
        function VoucherDetails(ev, Obj) {


            Constants.setObjByKey("VoucherDetailObj", Obj);
            $mdDialog.show({
                controller: 'VouchersDetailsController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/vouchers/voucher-details/voucher-details.html',
                parent: angular.element($document.body),
                fullscreen: true,
                clickOutsideToClose: true,
                locals: {

                }
            });

            // Constants.setObjByKey("VoucherDetailObj", Obj);
            // $state.go('app.VoucherDetails')

            // window.location = "/VoucherDetails?data=" + Obj.TransactionID; 

            // window.open("/VoucherDetails?data=" + Obj.TransactionID, '_blank').focus();
            // $mdDialog.show({
            //     controller: 'VouchersDetailsDialogController',
            //     controllerAs: 'vm',
            //     templateUrl: 'app/main/Accounts/vouchers/voucher-details/voucher-details-dialog.html',
            //     parent: angular.element($document.body),
            //     targetEvent: ev,
            //     fullscreen: true,
            //     multiple: true,
            //     clickOutsideToClose: false,
            //     locals: {
            //         event: ev,
            //         Obj: Obj
            //     }
            // });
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



        vm.deleteTransaction = deleteTransaction;
        function deleteTransaction(obj, index) {

            Dialog.confirm("are you sure?", function (IsConfirm) {
                if (IsConfirm) {

                    obj.ChequeAmount = null;
                    obj.ChequeAmountInWords = null;
                    obj.ChequeBookDetailID = null;
                    obj.ChequeNumber = null;
                    obj.ChequePayeeTitle = null;
                    obj.ChequeCOAID = null;


                    obj.TransactionStatus = false
                    HTTP.post(api.AddEditOrDeleteTransactions, obj, function (status, response) {
                        if (status) {
                            Dialog.ok("Transaction deleted");
                            vm.TransactionList.splice(index, 1);
                            // $state.reload();
                        }
                    });
                }
            })
        }

        vm.FinanCialYear = [];
        vm.GetFinancialYears = GetFinancialYears;
        function GetFinancialYears() {
            var Url = api.GetFinancialYears + "?isCurrentYearOnly=" + false;

            HTTP.get(Url, function (status, response) {
                vm.FinanCialYear = response.data;
                vm.FinancialYearID = vm.FinanCialYear[0].FinancialYearID;
            })
        }


        vm.ViewAttachments = ViewAttachments;
        function ViewAttachments(ev, Obj) {
            $mdDialog.show({
                controller: 'VoucherAttachmentsDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/vouchers/vouchers/voucher-attachments/voucher-attachments.html',
                parent: angular.element($document.body),
                targetEvent: ev,
                fullscreen: true,
                multiple: true,
                clickOutsideToClose: false,
                locals: {
                    event: ev,
                    Obj: Obj
                }
            });
        }

    }
})();