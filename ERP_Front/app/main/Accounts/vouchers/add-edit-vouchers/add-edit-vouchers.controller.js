(function () {
    'use strict';

    angular
        .module('app.AddEditVoucher')
        .controller('AddEditVoucherController', AddEditVoucherController);

    //====================  Inject   ====================//
    function AddEditVoucherController(api, $http, $scope, $stateParams, $document, Constants, $q, $state, $mdDialog, HTTP, Dialog, localStorageService, StorageService) {

        //====================  Data   ====================//
        var vm = this;

        // console.log($stateParams.isedit);
        vm.IsEdit = false;
        var Obj = null;


        // if (vm.EditOrNot == 1) {
        //     Obj = Constants.getObjByKey("DataObj");
        //     vm.IsEdit = true;
        // }
        // console.log($stateParams.isedit);
        if ($stateParams.isedit != null && $stateParams.isedit != "" && $stateParams.isedit == 1) {
            // var dataObj = JSON.parse($stateParams.dataobj);
            Obj = Constants.getObjByKey("DataObj");
            vm.IsEdit = true;
        }





        var EntryCount = 1;
        vm.ChartOfAccountLevels = Constants.GetChartOfAccountLevels();
        console.log("Obj", Obj)
        vm.BusinessID = Constants.getBusinessID();
        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();
        vm.MaxEntryNumber = 0;
        // console.log(vm.UserInfoObj);

        vm.SelectedBusinessObj = null;
        vm.chartOfAccountFilterObj = {
            "ChartOfAccountsID": null,
            "ChartOfAccountsCodeInteger": null,
            "ChartOfAccountsParentID": null,
            "ChartOfAccountsLevelInteger": null,
            "ChartOfAccountsBusinessID": null,
            "ChartOfAccountsIsCredited": null,
            "ChartOfAccountsIsDepreciated": null,
            "ChartOfAccountsDepreciationOfID": null,
            "ChartOfAccountsDepreciationPercentage": null,
            "ChartOfAccountsIsMonthlyDepreciation": null,
            "SearchQuery": null,
            "Pagenumber": 1,
            "Pagesize": 1000
        }


        $scope.Loading = false;

        $scope.submitBtnActive = false;
        vm.initislError = false;

        //====================  Methods   ====================//
        vm.closeDialog = closeDialog;

        Init();

        //====================  Methods Definations   ====================//


        function Init() {
            vm.MinVoucherDate = null;
            vm.MaxVoucherDate = new Date();
            // $element.find('input').on('keydown', function (ev) {
            //     ev.stopPropagation();
            // });

            // var browsers = document.getElementById('dataList');

            // browsers.addEventListener('change', function (e) {
            // console.log(e);
            // });
            var SelectedLevelFour = Constants.getObjByKey("SelectedLevelFour");
            // console.log(SelectedLevelFour);
            switch (vm.UserInfoObj.UserTypeID) {


                case vm.UserTypes.APPROVER:
                case vm.UserTypes.PREPARER:
                case vm.UserTypes.AUDIT:
                case vm.UserTypes.REVIEWER:

                    vm.SegmentID = vm.UserInfoObj.SegmentID
                    break;

                case vm.UserTypes.MASTER:
                    vm.SegmentID = 6;
                    vm.BusinessID = 38;
                    vm.CompanyID = 4;
                    if (vm.IsEdit) {
                        GetSegmentsBySearchQueryAndCompanyID(Obj.CompanyID, true);
                        GetCompaniesBySearchQueryAndCode(Obj.BusinessID, true);
                    }
                    break;

                default:
                    break;
            }

            GetVoucherTypes();
            GetBusinessesBySearchQueryAndCode(true, null, null);
            vm.DisplayTransactionDetailsList = [];
            GetCompaniesBySearchQueryAndCode(vm.BusinessID, true);
            GetSegmentsBySearchQueryAndCompanyID(vm.CompanyID, true);


            if (vm.IsEdit) {
                vm.TransactionObj = {
                    "TransactionID": Obj.TransactionID,
                    "TransactionNarration": Obj.TransactionNarration,
                    "SegmentDescription": Obj.SegmentDescription,
                    "TransactionTypeID": Obj.TransactionTypeID,
                    "VoucherTypeID": Obj.VoucherTypeID,
                    "SegmentID": Obj.SegmentID,
                    "VoucherDate": new Date(Obj.VoucherDate),
                    "IsCapital": Obj.IsCapital,
                    "BusinessID": Obj.BusinessID,
                    "SubCostCenterID": Obj.SubCostCenterID,
                    "TransactionAddedBy": Obj.TransactionAddedBy,
                    "DebitCreditRemarks": Obj.DebitCreditRemarks,
                    "TransactionNumber": Obj.TransactionNumber,
                    "VoucherNumber": Obj.VoucherNumber,
                    "CompanyID": Obj.CompanyID,
                    "VoucherNumberInteger": Obj.VoucherNumberInteger,
                    "TransactionUpdatedBy": vm.UserInfoObj.AspNetUserID,
                    "FinancialYearID": Obj.FinancialYearID,
                    "ChequeAmount": Obj.ChequeAmount,
                    "ChequeAmountInWords": Obj.ChequeAmountInWords,
                    "ChequeBookDetailID": Obj.ChequeBookDetailID,
                    "ChequeCOAID": Obj.ChequeCOAID,
                    "ChequeNumber": Obj.ChequeNumber,
                    "ChequePayeeTitle": Obj.ChequePayeeTitle,
                    "OldChequeBookDetailID": Obj.OldChequeBookDetailID,
                    "OldChequeCOAID": Obj.OldChequeCOAID,
                    "TransactionDetailsList": [],
                    "SupportingDocuments": []
                }
                if (Obj.ChequePayeeTitle != null) {
                    // GetChequeBooks(vm.TransactionObj.ChequeCOAID);
                }
                vm.DebitCreditSearchText = vm.TransactionObj.DebitCreditRemarks;
                GetSupportingDocumentsByTransactionID(Obj.TransactionID);
                GetTransactionDetails(Obj.TransactionID, null, null);


            } else {
                vm.TransactionObj = {
                    "TransactionID": null,
                    "TransactionNarration": null,
                    "SegmentDescription": null,
                    "TransactionTypeID": null,
                    "VoucherTypeID": null,
                    "BusinessID": vm.BusinessID,
                    "SegmentID": vm.SegmentID,
                    "CompanyID": vm.CompanyID,
                    "VoucherDate": new Date(),
                    // "VoucherDate": null,
                    "IsCapital": null,
                    "SubCostCenterID": null,
                    "TransactionAddedBy": vm.UserInfoObj.AspNetUserID,
                    "TransactionNumber": null,
                    "VoucherNumber": null,
                    "VoucherNumberInteger": null,
                    "TransactionDetailsList": [],
                    "SupportingDocuments": []
                }



                // for (var index = 0; index < 2; index++) {
                //     AddmoreTransections(true, 0);
                // }
            }
            if ($stateParams.isedit == "2") {
                GetChartOfAccountsAndLevels(null, SelectedLevelFour.ChartOfAccountsID, null);
            } else {
                GetChartOfAccountsAndLevels(null, null, vm.ChartOfAccountLevels.LEVEL_FIVE);
                AddmoreTransections(2);
            }
            GetFinancialYears(false);
            console.log("b4vm.TransactionObj", vm.TransactionObj);
        }


        //====================  Close Dialog   ====================//
        function closeDialog() {
            $mdDialog.hide();
        }

        vm.GetChartOfAccountsAndLevels = GetChartOfAccountsAndLevels;
        function GetChartOfAccountsAndLevels(SearchQuery, ParentCharOfAccountID, LevelID) {

            vm.chartOfAccountFilterObj.SearchQuery = SearchQuery;
            vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = LevelID;
            vm.chartOfAccountFilterObj.ChartOfAccountsParentID = ParentCharOfAccountID;

            HTTP.post(api.GetChartOfAccountsAndLevels, vm.chartOfAccountFilterObj, function (status, response) {
                if (response.data == null) {
                } else {
                    vm.FiveChartOfAccountList = response.data;


                    if ($stateParams.isedit == "2") {

                        $.each(response.data, function (i) {

                            // vm.TransactionObj.TransactionDetailsList.push(response.data[i]);

                            vm.TransactionObj.TransactionDetailsList.push({
                                "TransactionDetailID": null,
                                "SubCostCenterID": null,
                                "TransactionDetailNarration": null,
                                "DebitAmount": null,
                                "CreditAmount": null,
                                "FiveLevelSelectedObj": response.data[i],
                                "ChartOfAccountsID": response.data[i].ChartOfAccountsID,
                                "TransactionDetailUpdatedBy": null,
                                "TransactionDetailStatus": true,
                            });

                        })
                    }
                    // vm.TransactionObj.TransactionDetailsList[index].FiveChartOfAccountList = response.data;

                    // if (vm.ChartOfAccountLevels.LEVEL_FIVE == LevelID) {
                    //     vm.TransactionObj.TransactionDetailsList[index].FiveChartOfAccountList = response.data;
                    // } else {
                    //     vm.TransactionObj.TransactionDetailsList[index].FourChartOfAccountList = response.data;
                    // }


                }
            });

            // if (SearchQuery != null && ((LevelID == vm.ChartOfAccountLevels.LEVEL_FOUR) || (ParentCharOfAccountID != null && LevelID == vm.ChartOfAccountLevels.LEVEL_FIVE))) {
            //     var results = $q(function (resolve) {

            //         vm.chartOfAccountFilterObj.SearchQuery = SearchQuery;
            //         vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = LevelID;
            //         vm.chartOfAccountFilterObj.ChartOfAccountsParentID = ParentCharOfAccountID;

            // console.log("ParentCharOfAccountID", ParentCharOfAccountID)
            // console.log("ParentCharOfAccountID", LevelID)

            //         vm.BaseURL = api.GetChartOfAccountsAndLevels;
            //         HTTP.post(vm.BaseURL, vm.chartOfAccountFilterObj, function (status, response) {
            //             if (response.data == null) {

            //                 resolve([]);


            //             } else {

            //                 resolve(response.data);
            //             }
            //         });
            //     });

            //     var deferred = $q.defer();
            //     deferred.resolve(results);
            //     return deferred.promise;
            // } else {
            //     // Dialog.ok("please enter level 4 value")

            //     try {
            //         vm.DisplayTransactionDetailsList[index].SelectedObj = null;
            //         vm.Error = "NOTE: please enter level 4 value";

            //         var results = $q(function (resolve) {
            //             resolve([]);

            //         });

            //         var deferred = $q.defer();
            //         deferred.resolve(results);
            //         return deferred.promise;
            //     } catch (error) {

            //     }

            // }
        }

        // vm.SetSelectedAccountOBJ = SetSelectedAccountOBJ;
        // function SetSelectedAccountOBJ(NextElemId, SelectedObj, LevelID, index, refObj) {
        // console.log("autoCompleteSelected", refObj)
        //     try {
        //         switch (LevelID) {
        //             case vm.ChartOfAccountLevels.LEVEL_FOUR:
        //                // SelectedObj.SearchText = angular.copy(SelectedObj.SelectedObj.Level3_4Title);
        //                 SelectedObj.ChartOfAccountsLvLFourID = angular.copy(SelectedObj.SelectedObj.ChartOfAccountsID);
        //                 SelectedObj.ChartOfAccountsCodeLevelFour = angular.copy(SelectedObj.SelectedObj.ChartOfAccountsCode);

        //                 SelectedObj.IsFiveDisabled = false;

        //                 SelectedObj.SearchLvlFIveText = null
        //                 SelectedObj.ChartOfAccountsID = null;
        //                 SelectedObj.ChartOfAccountsCode = null;

        //                 break;

        //             case vm.ChartOfAccountLevels.LEVEL_FIVE:

        //                 SelectedObj.SearchLvlFIveText = angular.copy(SelectedObj.SelectedLvLFiveObj.Level3_4Title);
        //                 SelectedObj.ChartOfAccountsID = angular.copy(SelectedObj.SelectedLvLFiveObj.ChartOfAccountsID);
        //                 SelectedObj.ChartOfAccountsCode = angular.copy(SelectedObj.SelectedLvLFiveObj.ChartOfAccountWithParentCode);

        //                 break;

        //             default:
        //                 break;
        //         }

        //         angular.element("#" + NextElemId).focus();

        //     } catch (error) {
        //     }
        // }
        // vm.SetSelectedAccountOBJ2 = SetSelectedAccountOBJ2;
        // function SetSelectedAccountOBJ2(LevelID, index, refObj) {
        // console.log("autoCompleteSelected", refObj)
        //     try {
        //         switch (LevelID) {
        //             case vm.ChartOfAccountLevels.LEVEL_FOUR:
        //                 vm.DisplayTransactionDetailsList[index].SearchText2 = angular.copy(vm.DisplayTransactionDetailsList[index].SelectedObj2.ChartOfAccountsTitle);
        //                 vm.DisplayTransactionDetailsList[index].ChartOfAccountsLvLFourID2 = angular.copy(vm.DisplayTransactionDetailsList[index].SelectedObj2.ChartOfAccountsID);
        //                 vm.DisplayTransactionDetailsList[index].ChartOfAccountsCodeLevelFour2 = angular.copy(vm.DisplayTransactionDetailsList[index].SelectedObj2.ChartOfAccountsCode);

        //                 vm.DisplayTransactionDetailsList[index].IsFiveDisabled2 = false;

        //                 angular.element("#" + index + "-autocompleteLvLFive2").focus();
        //                 break;

        //             case vm.ChartOfAccountLevels.LEVEL_FIVE:

        //                 vm.DisplayTransactionDetailsList[index].SearchLvlFIveText2 = angular.copy(vm.DisplayTransactionDetailsList[index].SelectedLvLFiveObj2.ChartOfAccountsTitle);
        //                 vm.DisplayTransactionDetailsList[index].ChartOfAccountsID2 = angular.copy(vm.DisplayTransactionDetailsList[index].SelectedLvLFiveObj2.ChartOfAccountsID);
        //                 vm.DisplayTransactionDetailsList[index].ChartOfAccountsCode2 = angular.copy(vm.DisplayTransactionDetailsList[index].SelectedLvLFiveObj2.ChartOfAccountWithParentCode);

        //                 angular.element("#" + index + "-dr2").focus();
        //                 break;

        //             default:
        //                 break;
        //         }



        //     } catch (error) {
        //     }
        // }


        vm.NewLineFocus = NewLineFocus;
        function NewLineFocus(index) {

        }

        vm.AddmoreTransections = AddmoreTransections;

        // function AddmoreTransections(NewEntryNumber) {
        function AddmoreTransections(totallength) {


            for (var index = 0; index < totallength; index++) {

                vm.TransactionObj.TransactionDetailsList.push({
                    "TransactionDetailID": null,
                    "SubCostCenterID": null,
                    "TransactionDetailNarration": null,
                    "DebitAmount": null,
                    "CreditAmount": null,
                    "ChartOfAccountsID": null,
                    "TransactionDetailUpdatedBy": null,
                    "TransactionDetailStatus": true,
                })
            }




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


        vm.setSelectedCompany = setSelectedCompany;
        function setSelectedCompany(CompanyObj) {
            vm.SelectedCompanyObj = CompanyObj;
            // console.log(vm.SelectedCompanyObj)
        }

        vm.GetVoucherTypes = GetVoucherTypes;
        function GetVoucherTypes() {
            HTTP.get(api.GetVoucherTypes, function (status, response) {
                if (status) {
                    vm.VoucherTypes = response.data;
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

        vm.GetAvailableTransactionNumberAndVoucherNumber = GetAvailableTransactionNumberAndVoucherNumber;
        function GetAvailableTransactionNumberAndVoucherNumber(VoucherTypeID, IsVoucherChanged) {
            if (IsVoucherChanged == true) {
                if (VoucherTypeID == 1) {
                    vm.MinVoucherDate = null;
                } else {
                    vm.MinVoucherDate = vm.MaxVoucherDate;
                    vm.TransactionObj.VoucherDate = new Date();
                }
            }


            // if (vm.UserInfoObj.UserTypeID == vm.UserTypes.PREPARER) {
            //     if(VoucherTypeID = 1){
            //         vm.MinVoucherDate = null;
            //     }
            // } else if (vm.UserInfoObj.UserTypeID == vm.UserTypes.REVIEWER) {
            //     if (response.data[i].ApproverApprovalTypeID == 3) {
            //         response.data[i].IsEditAble = true;
            //     }
            // } else if (vm.UserInfoObj.UserTypeID == vm.UserTypes.APPROVER) {
            //     if (response.data[i].AuditApprovalTypeID == 3) {
            //         response.data[i].IsEditAble = true;
            //     }
            // } else if (vm.UserInfoObj.UserTypeID == vm.UserTypes.AUDIT) {
            //     response.data[i].IsEditAble = false;
            // }
            HTTP.get(api.GetAvailableTransactionNumberAndVoucherNumber + "?VoucherTypeID=" + VoucherTypeID + "&VoucherDate=" + Constants.dateformate(vm.TransactionObj.VoucherDate), function (status, response) {
                if (status) {

                    vm.TransactionObj.TransactionNumber = response.data.TransactionNumber;
                    vm.TransactionObj.VoucherNumber = response.data.VoucherNumber;
                    vm.TransactionObj.VoucherNumberInteger = response.data.VoucherNumberInteger;

                }
            })
        }


        vm.GetChequeBooks = GetChequeBooks;
        function GetChequeBooks(CoaId) {
            var Url = api.GetChequeBooks
                + "?ChartOfAccountID=" + CoaId
                + "&ChequeBookID=" + null
                + "&IsActive=" + true;

            HTTP.get(Url, function (status, response) {
                vm.ChequBookList = response.data;
            })
        }

        vm.ChequeBookChanged = ChequeBookChanged;
        function ChequeBookChanged() {

            if (vm.SelectedChequeBookObj.LatestUnusedChequeNumber > 0) {
                vm.TransactionObj.ChequeNumber = vm.SelectedChequeBookObj.LatestUnusedChequeNumber;
                vm.TransactionObj.ChequeBookDetailID = vm.SelectedChequeBookObj.LatestUnusedChequeBookDetailID;

            } else {
                Dialog.ok("This cheque Book does not contain any unsused cheque")
            }

        }

        vm.GetChequeDetails = GetChequeDetails;
        function GetChequeDetails() {
            vm.IsLoading = true;
            if (Obj.ChequeNumber != vm.TransactionObj.ChequeNumber) {
                var Url = api.GetChequeDetails
                    + "?ChartOfAccountID=" + vm.SelectedBankCoaid
                    + "&ChequeNumber=" + vm.TransactionObj.ChequeNumber
                    + "&ChequeBookID=" + null
                    ;

                HTTP.get(Url, function (status, response) {
                    vm.IsLoading = false;
                    vm.ChequBookDetailList = response.data;
                    if (vm.ChequBookDetailList != null && vm.ChequBookDetailList.length > 0) {
                        vm.TransactionObj.ChequeBookDetailID = vm.ChequBookDetailList[0].ChequeBookDetailID;
                        if (vm.ChequBookDetailList[0].IsUsed == true) {
                            Dialog.ok(vm.TransactionObj.ChequeNumber + " is already in use");
                            vm.TransactionObj.ChequeNumber = null;
                        }
                    } else {
                        Dialog.ok(vm.TransactionObj.ChequeNumber + " is invalid ");
                        vm.TransactionObj.ChequeNumber = null;
                    }

                })
            }

        }

        vm.GetChartOfAccountsBudgetForVoucher = GetChartOfAccountsBudgetForVoucher;
        function GetChartOfAccountsBudgetForVoucher(index) {
            // FinancialYearID, ChartOfAccountsID, ChartOfAccountsParentID, 
            if (index != null) {
                if (vm.SelectedBankIndex == index) {
                    vm.IsFirstBankSelected = false;
                    if (vm.TransactionObj.TransactionDetailsList[index].FiveLevelSelectedObj.ChartOfAccountsParentID != 139) {
                        vm.TransactionObj.ChequeNumber = null;
                    }
                }
                // console.log("plplplpl");
                // 139 bank
                if (vm.TransactionObj.TransactionDetailsList[index].FiveLevelSelectedObj.ChartOfAccountsParentID == 139 && vm.IsFirstBankSelected != true) {
                    vm.IsFirstBankSelected = true;
                    vm.SelectedBankIndex = index;
                    vm.SelectedBankCoaid = vm.TransactionObj.TransactionDetailsList[index].FiveLevelSelectedObj.ChartOfAccountsID;
                    GetChequeBooks(vm.TransactionObj.TransactionDetailsList[index].FiveLevelSelectedObj.ChartOfAccountsID);
                } else {
                    vm.IsInvalidCheque = true;

                }
            }


            if ($stateParams.isedit == "2") {

                //                GetChartOfAccountsAndLevels(null, SelectedLevelFour.ChartOfAccountsID, null);

                $.each(vm.TransactionObj.TransactionDetailsList, function (i) {

                    vm.BaseURL = api.GetChartOfAccountsBudgetForVoucher
                        + "?FinancialYearID=" + vm.TransactionObj.FinancialYearID
                        + "&ChartOfAccountsID=" + vm.TransactionObj.TransactionDetailsList[i].FiveLevelSelectedObj.ChartOfAccountsID
                        + "&ChartOfAccountsParentID=" + vm.TransactionObj.TransactionDetailsList[i].FiveLevelSelectedObj.ChartOfAccountsParentID;

                    HTTP.get(vm.BaseURL, function (status, response) {

                        vm.TransactionObj.TransactionDetailsList[i].AccountBudget = response.data;
                        vm.TransactionObj.TransactionDetailsList[i].TotalBudget = response.data.TotalBudget;
                        vm.TransactionObj.TransactionDetailsList[i].TotalActualBalance = response.data.TotalActualBalance;
                        vm.TransactionObj.TransactionDetailsList[i].RemainingBalance = (vm.TransactionObj.TransactionDetailsList[i].TotalBudget - vm.TransactionObj.TransactionDetailsList[i].TotalActualBalance);
                    });

                });



            } else {
                vm.BaseURL = api.GetChartOfAccountsBudgetForVoucher
                    + "?FinancialYearID=" + vm.TransactionObj.FinancialYearID
                    + "&ChartOfAccountsID=" + vm.TransactionObj.TransactionDetailsList[index].FiveLevelSelectedObj.ChartOfAccountsID
                    + "&ChartOfAccountsParentID=" + vm.TransactionObj.TransactionDetailsList[index].FiveLevelSelectedObj.ChartOfAccountsParentID;

                HTTP.get(vm.BaseURL, function (status, response) {

                    vm.TransactionObj.TransactionDetailsList[index].AccountBudget = response.data;
                    vm.TransactionObj.TransactionDetailsList[index].TotalBudget = response.data.TotalBudget;
                    vm.TransactionObj.TransactionDetailsList[index].TotalActualBalance = response.data.TotalActualBalance;
                    vm.TransactionObj.TransactionDetailsList[index].RemainingBalance = (vm.TransactionObj.TransactionDetailsList[index].TotalBudget - vm.TransactionObj.TransactionDetailsList[index].TotalActualBalance);
                });
            }

        }


        vm.AddEditOrDeleteTransactions = AddEditOrDeleteTransactions;
        function AddEditOrDeleteTransactions() {

            FormValidation(function (IsSubmitForm, msg) {
                if (IsSubmitForm) {
                    $scope.submitBtnActive = true
                    vm.TransactionObj.VoucherDate = Constants.dateformate(vm.TransactionObj.VoucherDate);

                    vm.TransactionObj.TransactionNarration = vm.SearchText;
                    vm.TransactionObj.UserTypeID = vm.UserInfoObj.UserTypeID;
                    vm.TransactionObj.DebitCreditRemarks = vm.DebitCreditSearchText;

                    if (vm.TransactionObj.ChequeNumber == null) {
                        vm.TransactionObj.ChequeCOAID = null;
                        vm.TransactionObj.ChequeBookDetailID = null;
                        vm.TransactionObj.ChequePayeeTitle = null;
                        vm.TransactionObj.ChequeAmount = null;
                        vm.TransactionObj.ChequeAmountInWords = null;
                    } else {
                        vm.TransactionObj.ChequeCOAID = vm.SelectedBankCoaid;
                        // vm.TransactionObj.ChequeBookDetailID = vm.SelectedChequeBookDetailID;
                        vm.TransactionObj.ChequeAmount = vm.TransactionObj.TransactionDetailsList[vm.SelectedBankIndex].CreditAmount;
                        vm.TransactionObj.ChequeAmountInWords = Constants.covertWords(vm.TransactionObj.ChequeAmount);
                    }

                    console.log("TransactionObj", vm.TransactionObj);

                    HTTP.post(api.AddEditOrDeleteTransactions, vm.TransactionObj, function (status, response) {
                        if (response.data != null) {
                            Dialog.ok("Transaction added");
                            if ($stateParams.isedit == 1) {
                                Constants.setObjByKey("DataObj", vm.TransactionObj);
                            }


                            vm.TransactionObj.TransactionID = response.data;
                            Constants.setObjByKey("VoucherDetailObj", vm.TransactionObj);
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
                            $state.reload();

                        }
                    });
                } else {
                    // Dialog.ok(msg);
                    vm.Error = msg;
                }
            })

        }

        function FormValidation(callback) {


            vm.totalDebit = 0;
            vm.totalCredit = 0;
            $.each(vm.TransactionObj.TransactionDetailsList, function (i) {
                if (vm.TransactionObj.TransactionDetailsList[i].TransactionDetailStatus == true) {
                    vm.totalDebit += vm.TransactionObj.TransactionDetailsList[i].DebitAmount;
                    vm.totalCredit += vm.TransactionObj.TransactionDetailsList[i].CreditAmount;
                }
            });

            if (vm.totalDebit != vm.totalCredit) {
                callback(false, "Note: Total of debit side amount must be equals to total of Credit side amount.")
            } else {
                callback(true, "");
            }

            // panga
            // console.log("okokok");
            vm.ReqObj = {};
            //vm.TransactionObj.TransactionDetailsList = [];
            // $.each(vm.DisplayTransactionDetailsList, function (i) {

            //     vm.TransactionObj.TransactionDetailsList.push(
            //         vm.DisplayTransactionDetailsList[i]
            //     );
            //     vm.TransactionObj.TransactionDetailsList[vm.TransactionObj.TransactionDetailsList.length - 1].EntryNumber = i + 1;
            //     vm.TransactionObj.TransactionDetailsList[vm.TransactionObj.TransactionDetailsList.length - 1].ParentEntryNumber = -1;
            //     for (var j = 0; j < vm.DisplayTransactionDetailsList[i].children.length && vm.DisplayTransactionDetailsList[i].ParentEntryNumber == -1; j++) {
            //         vm.TransactionObj.TransactionDetailsList.push(
            //             vm.DisplayTransactionDetailsList[i].children[j]
            //         );
            //         vm.TransactionObj.TransactionDetailsList[vm.TransactionObj.TransactionDetailsList.length - 1].EntryNumber = (i + 1) + "." + (j + 1);
            //         vm.TransactionObj.TransactionDetailsList[vm.TransactionObj.TransactionDetailsList.length - 1].ParentEntryNumber = i + 1;

            //         // vm.TransactionObj.TransactionDetailsList[vm.TransactionObj.TransactionDetailsList.length - 1].children = [];

            //     }
            //     vm.TransactionObj.TransactionDetailsList[i].children = [];

            //     if (vm.DisplayTransactionDetailsList[i].ChartOfAccountsCode == null || vm.DisplayTransactionDetailsList[i].ChartOfAccountsCode == "") {
            //         callback(false, "Note: Level 5 field required.")
            //         return false;
            //     } else if ((vm.DisplayTransactionDetailsList[i].DebitAmount == 0 && vm.DisplayTransactionDetailsList[i].CreditAmount == 0)
            //         || (vm.DisplayTransactionDetailsList[i].DebitAmount == null && vm.DisplayTransactionDetailsList[i].CreditAmount == null)) {
            //         callback(false, "Note: Dr and Cr both are not allowed to value 0 or empty.")
            //         return false;
            //     }
            //     // else {
            //     //     if ((vm.DisplayTransactionDetailsList.length - 1) == i) {
            //     //         callback(true, "")
            //     //         return false;
            //     //     }

            //     // }
            // })

        }


        vm.GetTransactionDetails = GetTransactionDetails;
        function GetTransactionDetails(TransactionID, ChartOfAccountsID, SearchQuery) {

            vm.BaseURL = api.GetTransactionDetails
                + "?TransactionID=" + TransactionID
                + "&ChartOfAccountsID=" + ChartOfAccountsID
                + "&SearchQuery=" + SearchQuery
                + "&Pagenumber=" + 1
                + "&Pagesize=" + null

            HTTP.get(vm.BaseURL, function (status, response) {
                if (status) {

                    vm.TransactionObj.TransactionDetailsList = response.data.TransactionDetailsList;

                    $.each(vm.TransactionObj.TransactionDetailsList, function (i) {
                        vm.TransactionObj.TransactionDetailsList[i].FourLevelSelectedObj = {};
                        vm.TransactionObj.TransactionDetailsList[i].FourChartOfAccountList = [];
                        vm.TransactionObj.TransactionDetailsList[i].FourLevelSelectedObj.Level3_4Title = angular.copy(vm.TransactionObj.TransactionDetailsList[i].level4 + " - " + vm.TransactionObj.TransactionDetailsList[i].level5);
                        vm.TransactionObj.TransactionDetailsList[i].FourLevelSelectedObj.ChartOfAccountsCode = angular.copy(vm.TransactionObj.TransactionDetailsList[i].level4_AccNo);
                        vm.TransactionObj.TransactionDetailsList[i].FourLevelSelectedObj.TransactionDetailID = angular.copy(vm.TransactionObj.TransactionDetailsList[i].TransactionDetailID);
                        vm.TransactionObj.TransactionDetailsList[i].FourLevelSelectedObj.ChartOfAccountsID = angular.copy(vm.TransactionObj.TransactionDetailsList[i].Level_4_COA_ID);
                        vm.TransactionObj.TransactionDetailsList[i].FourChartOfAccountList.push({
                            "TransactionDetailID": angular.copy(vm.TransactionObj.TransactionDetailsList[i].TransactionDetailID),
                            "SubCostCenterID": null,
                            "TransactionDetailNarration": null,
                            "ChartOfAccountsID": angular.copy(vm.TransactionObj.TransactionDetailsList[i].Level_4_COA_ID),
                            "TransactionDetailUpdatedBy": null,
                            "TransactionDetailStatus": true,
                            "Level3_4Title": angular.copy(vm.TransactionObj.TransactionDetailsList[i].FourLevelSelectedObj.Level3_4Title)
                        })

                        vm.TransactionObj.TransactionDetailsList[i].FiveLevelSelectedObj = {};
                        vm.TransactionObj.TransactionDetailsList[i].FiveChartOfAccountList = [];

                        vm.TransactionObj.TransactionDetailsList[i].FiveLevelSelectedObj.Level3_4Title = angular.copy(vm.TransactionObj.TransactionDetailsList[i].level5);
                        vm.TransactionObj.TransactionDetailsList[i].FiveLevelSelectedObj.ChartOfAccountsCode = angular.copy(vm.TransactionObj.TransactionDetailsList[i].level5_AccNo);
                        vm.TransactionObj.TransactionDetailsList[i].FiveLevelSelectedObj.TransactionDetailID = angular.copy(vm.TransactionObj.TransactionDetailsList[i].TransactionDetailID);
                        vm.TransactionObj.TransactionDetailsList[i].FiveLevelSelectedObj.ChartOfAccountsID = angular.copy(vm.TransactionObj.TransactionDetailsList[i].Level_5_COA_ID);
                        vm.TransactionObj.TransactionDetailsList[i].FiveChartOfAccountList.push({
                            "TransactionDetailID": angular.copy(vm.TransactionObj.TransactionDetailsList[i].TransactionDetailID),
                            "SubCostCenterID": null,
                            "TransactionDetailNarration": null,
                            "ChartOfAccountsID": angular.copy(vm.TransactionObj.TransactionDetailsList[i].Level_4_COA_ID),
                            "TransactionDetailUpdatedBy": null,
                            "TransactionDetailStatus": true,
                            "Level3_4Title": angular.copy(vm.TransactionObj.TransactionDetailsList[i].FourLevelSelectedObj.Level3_4Title)
                        })

                    });

                    UpdateTotalsOfDebitAndCredit();

                    // console.log(vm.TransactionObj)
                    // vm.DisplayTransactionDetailsList = response.data;

                    // vm.DisplayTransactionDetailsList = Constants.treeify(response.data, "EntryNumber", "ParentEntryNumber");

                    // $.each(vm.DisplayTransactionDetailsList, function (i) {

                    //     vm.DisplayTransactionDetailsList[i].SelectedObj = {};
                    //     vm.DisplayTransactionDetailsList[i].SelectedObj.ChartOfAccountsTitle = angular.copy(vm.DisplayTransactionDetailsList[i].level4);
                    //     vm.DisplayTransactionDetailsList[i].SearchText = angular.copy(vm.DisplayTransactionDetailsList[i].level4);
                    //     // vm.DisplayTransactionDetailsList[i].SelectedObj.ChartOfAccountsLvLFourID = angular.copy(vm.DisplayTransactionDetailsList[i].Level_4_COA_ID);
                    //     vm.DisplayTransactionDetailsList[i].ChartOfAccountsLvLFourID = angular.copy(vm.DisplayTransactionDetailsList[i].Level_4_COA_ID);
                    //     vm.DisplayTransactionDetailsList[i].SelectedObj.ChartOfAccountsCode = angular.copy(vm.DisplayTransactionDetailsList[i].level4_AccNo);
                    //     vm.DisplayTransactionDetailsList[i].ChartOfAccountsCodeLevelFour = angular.copy(vm.DisplayTransactionDetailsList[i].level4_AccNo);


                    //     // SetSelectedAccountOBJ(vm.ChartOfAccountLevels.LEVEL_FOUR, i, vm.DisplayTransactionDetailsList[i]);



                    //     // vm.DisplayTransactionDetailsList[index].SearchLvlFIveText = angular.copy(vm.DisplayTransactionDetailsList[index].SelectedLvLFiveObj.ChartOfAccountsTitle);
                    //     // vm.DisplayTransactionDetailsList[index].ChartOfAccountsID = angular.copy(vm.DisplayTransactionDetailsList[index].SelectedLvLFiveObj.ChartOfAccountsID);
                    //     // vm.DisplayTransactionDetailsList[index].ChartOfAccountsCode = angular.copy(vm.DisplayTransactionDetailsList[index].SelectedLvLFiveObj.ChartOfAccountWithParentCode);


                    //     vm.DisplayTransactionDetailsList[i].SelectedLvLFiveObj = null;
                    //     vm.DisplayTransactionDetailsList[i].SearchLvlFIveText = vm.DisplayTransactionDetailsList[i].level5;
                    //     vm.DisplayTransactionDetailsList[i].ChartOfAccountsCode = vm.DisplayTransactionDetailsList[i].level5_AccNo;
                    //     // vm.DisplayTransactionDetailsList[i].SelectedLvLFiveObj.ChartOfAccountsID = angular.copy(vm.DisplayTransactionDetailsList[i].Level_5_COA_ID);
                    //     // vm.DisplayTransactionDetailsList[i].ChartOfAccountsID = angular.copy(vm.DisplayTransactionDetailsList[i].Level_5_COA_ID);;
                    //     // vm.DisplayTransactionDetailsList[i].SelectedLvLFiveObj.ChartOfAccountWithParentCode = angular.copy(vm.DisplayTransactionDetailsList[i].level5_AccNo);

                    //     // SetSelectedAccountOBJ(vm.ChartOfAccountLevels.LEVEL_FIVE, i, vm.DisplayTransactionDetailsList[i]);
                    //     $.each(vm.DisplayTransactionDetailsList[i].children, function (j) {
                    //         vm.DisplayTransactionDetailsList[i].children[j].SelectedObj = {};
                    //         vm.DisplayTransactionDetailsList[i].children[j].SelectedObj.ChartOfAccountsTitle = angular.copy(vm.DisplayTransactionDetailsList[i].children[j].level4);
                    //         vm.DisplayTransactionDetailsList[i].children[j].SearchText = angular.copy(vm.DisplayTransactionDetailsList[i].children[j].level4);
                    //         vm.DisplayTransactionDetailsList[i].children[j].ChartOfAccountsLvLFourID = angular.copy(vm.DisplayTransactionDetailsList[i].children[j].Level_4_COA_ID);
                    //         vm.DisplayTransactionDetailsList[i].children[j].SelectedObj.ChartOfAccountsCode = angular.copy(vm.DisplayTransactionDetailsList[i].children[j].level4_AccNo);
                    //         vm.DisplayTransactionDetailsList[i].children[j].ChartOfAccountsCodeLevelFour = angular.copy(vm.DisplayTransactionDetailsList[i].children[j].level4_AccNo);

                    //         vm.DisplayTransactionDetailsList[i].children[j].SelectedLvLFiveObj = null;
                    //         vm.DisplayTransactionDetailsList[i].children[j].SearchLvlFIveText = vm.DisplayTransactionDetailsList[i].children[j].level5;
                    //         vm.DisplayTransactionDetailsList[i].children[j].ChartOfAccountsCode = vm.DisplayTransactionDetailsList[i].children[j].level5_AccNo;

                    //     })

                    // })



                    // console.log(vm.printArry);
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

        vm.RemoveTransections = RemoveTransections;
        function RemoveTransections(index) {

            if (vm.IsEdit == false) {
                vm.TransactionObj.TransactionDetailsList.splice(index, 1);
            } else {
                vm.TransactionObj.TransactionDetailsList[index].TransactionDetailStatus = false;
            }
            UpdateTotalsOfDebitAndCredit();
        }

        vm.MenageDebitCreditValues = MenageDebitCreditValues;
        // function MenageDebitCreditValues(index, EntryNumber, DebitAmount, CreditAmount) {
        function MenageDebitCreditValues(EntryObj, IsCredit) {
            if (EntryObj.children.length == 1) {
                if (IsCredit == true) {
                    EntryObj.DebitAmount = 0;
                    EntryObj.children[0].DebitAmount = EntryObj.CreditAmount;
                    EntryObj.children[0].CreditAmount = 0;
                } else {
                    EntryObj.CreditAmount = 0;
                    EntryObj.children[0].CreditAmount = EntryObj.DebitAmount;
                    EntryObj.children[0].DebitAmount = 0;
                }
            } else {
                // loop through child and valid sum with parent
            }
        }


        vm.TotalDebit = 0;
        vm.TotalCredit = 0;

        vm.AddNewTransactionRow = AddNewTransactionRow;
        function AddNewTransactionRow(ev) {

            // on press Enter Key
            if (ev.which === 13) {
                AddmoreTransections(1);
            }

        }


        vm.UpdateTotalsOfDebitAndCredit = UpdateTotalsOfDebitAndCredit;
        function UpdateTotalsOfDebitAndCredit(IsDebit, index) {

            if (IsDebit == true) {

                vm.TransactionObj.TransactionDetailsList[index].TotalActualBalance = vm.TransactionObj.TransactionDetailsList[index].AccountBudget.TotalActualBalance;
                vm.TransactionObj.TransactionDetailsList[index].TotalActualBalance += vm.TransactionObj.TransactionDetailsList[index].DebitAmount;
                vm.TransactionObj.TransactionDetailsList[index].RemainingBalance = (vm.TransactionObj.TransactionDetailsList[index].AccountBudget.TotalBudget - vm.TransactionObj.TransactionDetailsList[index].TotalActualBalance);
            } else {

            }

            vm.TotalDebit = 0;
            vm.TotalCredit = 0;
            for (var index = 0; index < vm.TransactionObj.TransactionDetailsList.length; index++) {
                var ObjData = vm.TransactionObj.TransactionDetailsList[index];
                vm.TotalDebit = ObjData.DebitAmount + vm.TotalDebit;
                vm.TotalCredit = ObjData.CreditAmount + vm.TotalCredit;
            }
        }

        vm.GetFinancialYears = GetFinancialYears;
        function GetFinancialYears(isCurrentYearOnly) {
            HTTP.get(api.GetFinancialYears + "?isCurrentYearOnly=" + isCurrentYearOnly, function (status, response) {
                if (status) {

                    vm.TodayDate = new Date();
                    vm.FinancialYearList = response.data;

                    for (var index = 0; index < vm.FinancialYearList.length; index++) {
                        var element = vm.FinancialYearList[index];
                        if (vm.TodayDate > (new Date(element.FinancialYearStartDate)) && vm.TodayDate < (new Date(element.FinancialYearEndDate))) {
                            // console.log(element)

                            vm.FinancialYearList[index].IsCurrentYear = true;
                        } else {
                            vm.FinancialYearList[index].IsCurrentYear = false;
                        }
                    }

                    // vm.TransactionObj.FinancialYearID = vm.FinancialYear.FinancialYearID;
                }
            });
        }


        vm.AddEditChartOfAccount = AddEditChartOfAccount;
        function AddEditChartOfAccount(ev, IsEdit, Obj) {
            $mdDialog.show({
                controller: 'AddEditChartOfAccountInVouchersDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/vouchers/add-edit-vouchers/add-edit-chart-of-accounts-in-vouchers/add-edit-chart-of-accounts-in-vouchers-dialog.html',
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
            }).then(function (IsAdded) {
                if (IsAdded) {
                    // alert(IsAdded)
                    GetChartOfAccountsAndLevels(null, null, vm.ChartOfAccountLevels.LEVEL_FIVE);
                }
            });
        }



        vm.fileLoading = false;
        vm.AddDocument = AddDocument;
        function AddDocument(file) {
            vm.fileLoading = true;
            var formdata = null;
            formdata = new FormData();

            for (var i = 0; i < file.files.length; i++) {
                formdata.append("uploadedFile", file.files[i])
            }

            uploadStudentImg(formdata, function (filename) {
                $.each(filename, function (i) {
                    var FileLists = filename[i].split("~");
                    // console.log(FileLists)
                    vm.TransactionObj.SupportingDocuments.push({
                        "TransactionDocumentID": null,
                        "TransactionID": null,
                        "DocumentTitle": "default",
                        "DocumentFileName": FileLists[0],
                        "Status": true
                    })
                })
                vm.fileLoading = false;
            });
        }



        function uploadStudentImg(FormData, callback) {
            $http({
                method: "POST",
                url: api.UploadUserImage,
                transformRequest: [],
                headers: {
                    'Content-Type': undefined,
                    'Authorization': 'bearer ' + StorageService.getItem(localStorageService, 'TOKKEN_KEY').access_token
                },
                data: FormData
            }).then(function mySucces(response) {

                callback(response.data.FileNames);

            }, function (error) {
                Dialog.ok("something went wrong");
                // console.log(error);
            })
        }


        // vm.test = test;
        // function test(ev) {
        // console.log(ev);
        // }
        vm.GetSupportingDocumentsByTransactionID = GetSupportingDocumentsByTransactionID
        function GetSupportingDocumentsByTransactionID(TransactionID) {
            HTTP.get(api.GetSupportingDocumentsByTransactionID + "?TransactionID=" + TransactionID, function (status, response) {
                if (status) {
                    vm.TransactionObj.SupportingDocuments = response.data;
                }
            });
        }


        vm.AddOrUpdateTransactionDocument = AddOrUpdateTransactionDocument;
        function AddOrUpdateTransactionDocument(obj, Status, index) {
            obj.Status = null;
            obj.Status = Status;
            var FileObj = {
                "SupportingDocuments": [
                    obj
                ]
            }
            // console.log(obj);
            HTTP.post(api.AddOrUpdateTransactionDocument, FileObj, function (status, res) {
                if (status == true) {
                    vm.TransactionObj.SupportingDocuments.splice(index, 1)
                    Dialog.ok("File deleted");
                }
            });
        }




        vm.GetVoucherRemarks = GetVoucherRemarks;
        function GetVoucherRemarks(SearchText) {

            if (SearchText != null) {
                var results = $q(function (resolve) {

                    vm.BaseURL = api.GetVoucherRemarks + "?SearchQuery=" + SearchText;
                    HTTP.get(vm.BaseURL, function (status, response) {
                        if (response.data == null) {
                            resolve([]);
                        } else {
                            resolve(response.data);
                        }
                    });
                });

                var deferred = $q.defer();
                deferred.resolve(results);
                return deferred.promise;
            }

            // HTTP.get(api.GetVoucherRemarks + "?SearchQuery=" + SearchText, function (status, response) {

            // })
        }

        vm.SetText = SetText;
        function SetText(IsDebitCreditRemarks) {
            if (IsDebitCreditRemarks == true) {
                vm.DebitCreditSearchText = vm.TransactionObj.DebitCreditRemarks;
            } else {
                vm.SearchText = vm.TransactionObj.TransactionNarration;
            }
        }

    }
})();