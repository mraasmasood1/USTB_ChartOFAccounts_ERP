
(function () {
    'use strict';
    angular
        .module('app.CreateBudgetWithUC')
        .controller('CreateBudgetWithUCController', CreateBudgetWithUCController);

    /**@ INJECT */
    function CreateBudgetWithUCController(HTTP, Constants, $mdDialog, $element, $filter, $document, api, Dialog, $state) {

        var vm = this;
        vm.IsEdit = false;
        vm.UserInfoObj = Constants.getUserInfo();
        vm.UserTypes = Constants.getUserTypes();
        console.log("UserInfoObj", vm.UserInfoObj);
        Init();

        function Init() {
            GetFinancialYears(false);
        }


        var BudgetObj = {
            "UtilizationCode": 0,
            "AccumulatedUC": 0,
            "BudgetEstimates": 0,
            "ActualExpOrReceipts": 0,
            "ExpectedExpOrReceipts": 0,
            "TotalReceived": 0,
            "BudgetEstimatesForNextYear": 0,
            "BudgetDescription": null,
            "BudgetAmount": null
        }


        vm.NewBudgetList = [];
        vm.GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT = GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT;
        function GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT() {

            console.log("GET_BudgetEstimation_List");
            HTTP.get(api.GET_TRANSACTIONS_DETAILS_FOR_BUDGET_REPORT
                + "?coaid=" + null
                // + "&FYID=" + vm.FinancialYearID.FinancialYearID, function (status, response) {
                + "&FYID=" + null, function (status, response) {
                    if (status) {
                        // vm.TotalBudget = 0;
                        // vm.TotalActual_Balance = 0;
                        // vm.BudgetTransactionDetails = response.data;
                        vm.NewBudgetList = [];
                        vm.BudgetTransactionDetails = $filter('orderBy')(response.data, ['lvl5UC']);
                        console.log("vm.BudgetTransactionDetails", vm.BudgetTransactionDetails)
                        var PreviousIndex = 0;
                        $.each(vm.BudgetTransactionDetails, function (i) {
                            vm.BudgetTransactionDetails[i].AccumulatedUCBalance = 0;

                            // PreviousIndex =  (i == 0 ? 2 : i) - 1;
                            var DateCheck = new Date(vm.BudgetTransactionDetails[i].VoucherDate);
                            console.log(DateCheck.getMonth())
                            if (i == 0) {



                                BudgetObj.UtilizationCode = vm.BudgetTransactionDetails[i].lvl5UC;
                                BudgetObj.AccumulatedUCBalance = vm.BudgetTransactionDetails[i].DebitAmount - vm.BudgetTransactionDetails[i].CreditAmount;

                                if (DateCheck.getMonth() <= 8) {

                                    BudgetObj.ActualExpOrReceipts = vm.BudgetTransactionDetails[i].DebitAmount - vm.BudgetTransactionDetails[i].CreditAmount;

                                }


                                //  else {
                                //     BudgetObj.ActualExpOrReceipts = 0;
                                // }

                            } else if (vm.BudgetTransactionDetails[i].lvl5UC == vm.BudgetTransactionDetails[i - 1].lvl5UC && i != 0) {

                                BudgetObj.UtilizationCode = vm.BudgetTransactionDetails[i].lvl5UC;
                                BudgetObj.AccumulatedUCBalance = BudgetObj.AccumulatedUCBalance + (vm.BudgetTransactionDetails[i].DebitAmount - vm.BudgetTransactionDetails[i].CreditAmount);
                                if (DateCheck.getMonth() <= 8) {
                                    BudgetObj.ActualExpOrReceipts = BudgetObj.ActualExpOrReceipts + (vm.BudgetTransactionDetails[i].DebitAmount - vm.BudgetTransactionDetails[i].CreditAmount);
                                }
                                // else {
                                //     BudgetObj.ActualExpOrReceipts = BudgetObj.ActualExpOrReceipts;
                                // }

                            } else {
                                vm.NewBudgetList.push(angular.copy(BudgetObj));


                                BudgetObj.UtilizationCode = 0;
                                BudgetObj.AccumulatedUCBalance = 0;
                                BudgetObj.BudgetEstimates = 0;
                                BudgetObj.ExpectedExpOrReceipts = 0;
                                BudgetObj.TotalReceived = 0;
                                BudgetObj.BudgetEstimatesForNextYear = 0;




                                BudgetObj.UtilizationCode = vm.BudgetTransactionDetails[i].lvl5UC;
                                BudgetObj.AccumulatedUCBalance = vm.BudgetTransactionDetails[i].DebitAmount - vm.BudgetTransactionDetails[i].CreditAmount;
                                if (DateCheck.getMonth() <= 8) {
                                    BudgetObj.ActualExpOrReceipts = BudgetObj.ActualExpOrReceipts + vm.BudgetTransactionDetails[i].DebitAmount - vm.BudgetTransactionDetails[i].CreditAmount;
                                }
                                if (vm.BudgetTransactionDetails.length == (i + 1)) {
                                    vm.NewBudgetList.push(angular.copy(BudgetObj));
                                }
                                // Last entry 

                                // else {
                                //     BudgetObj.ActualExpOrReceipts = 
                                // }

                            }

                        });

                        // console.log("vm.BudgetTransactionDetails", vm.BudgetTransactionDetails)



                    }
                });
        }


        vm.CalculateTotalReceived = CalculateTotalReceived;

        function CalculateTotalReceived(index, ActualExpOrReceipts, ExpectedExpOrReceipts) {
            vm.NewBudgetList[index].TotalReceived = ActualExpOrReceipts + ExpectedExpOrReceipts;
        }

        vm.FinanCialYear = [];

        vm.GetFinancialYears = GetFinancialYears;
        function GetFinancialYears(isCurrentYearOnly) {
            HTTP.get(api.GetFinancialYears + "?isCurrentYearOnly=" + isCurrentYearOnly, function (status, response) {
                if (status) {

                    vm.FinancialYear = response.data;
                    // vm.TransactionObj.FinancialYearID = response.data[0].FinancialYearID;
                }
            });
        }

        // vm.AddEditOrDeleteChartOfAccountsBudget = AddEditOrDeleteChartOfAccountsBudget;
        // function AddEditOrDeleteChartOfAccountsBudget() {

        //     vm.BudgetObj = {
        //         "FinancialYearID": null,
        //         "BudgetTypeID": null,
        //         "CompanyID": null,
        //         "SegmentID": null,
        //         "BudgetAddedBy": null,
        //         "BudgetUpdatedBy": null,
        //         "BudgetsList": []
        //     }

        //     vm.BudgetObj.BudgetsList = vm.BudgetList;

        //     vm.submitBtnActive = true;
        //     vm.BudgetObj.FinancialYearID = vm.FinancialYearID;
        //     vm.BudgetObj.BudgetTypeID = vm.BudgetTypeID;
        //     vm.BudgetObj.CompanyID = vm.UserInfoObj.CompanyID;
        //     vm.BudgetObj.SegmentID = vm.UserInfoObj.SegmentID;
        //     vm.BudgetObj.BudgetUpdatedBy = vm.UserInfoObj.AspNetUserID;
        //     var Msg = "Budget is Edited Successfully";

        //     console.log("BudgetObj", vm.BudgetObj);
        //     HTTP.post(api.AddEditOrDeleteChartOfAccountsBudget, vm.BudgetObj, function (status, response) {
        //         vm.submitBtnActive = false;

        //         if (status) {

        //             Dialog.ok(Msg);
        //             vm.IsEdit = false;
        //         }
        //     });

        // }


        vm.ADD_BudgetEstimation = ADD_BudgetEstimation;
        function ADD_BudgetEstimation() {

            vm.CreateBudgetObj = {
                "BudgetEstimationId": null,
                "Title": null,
                "PreFYTitle": null,
                "BdgtTypeId": null,
                "CrntFYID": null,
                "CrntFYTitle": null,
                "NextFYTitle": null,
                "BudgetEstimationStatus": true,
                "DetailList": [
                ]
            }

            $.each(vm.NewBudgetList, function (i) {

                vm.CreateBudgetObj.push({
                    "BudgetEstimationDetailId": 1,
                    "BudgetEstimationId": 1,
                    "UC": vm.NewBudgetList[i].UtilizationCode,
                    "ActualAmount": vm.NewBudgetList[i].AccumulatedUCBalance,
                    "BudgetEstimationCrntYearAmount": vm.NewBudgetList[i].BudgetEstimates,
                    "ActualExpOf9MnthAmount": vm.NewBudgetList[i].ActualExpOrReceipts,
                    "ExpectedExpOf3MnthAmount": vm.NewBudgetList[i].ExpectedExpOrReceipts,
                    "BudgetEstimationNxtYearAmount": vm.NewBudgetList[i].BudgetEstimationNxtYearAmount,
                    "BudgetEstimationNxtYearDesc": vm.NewBudgetList[i].BudgetEstimationNxtYearDesc,
                    "TotalRcvd": vm.NewBudgetList[i].TotalReceived,
                    "BudgetEstimationNxtYearFYID": 1
                })

            })
            // {
            //     "BudgetEstimationDetailId": 1,
            //     "BudgetEstimationId": 1,
            //     "UC": "sample string 2",
            //     "ActualAmount": 1.1,
            //     "BudgetEstimationCrntYearAmount": 1.1,
            //     "ActualExpOf9MnthAmount": 1.1,
            //     "ExpectedExpOf3MnthAmount": 1.1,
            //     "BudgetEstimationNxtYearAmount": 1.1,
            //     "BudgetEstimationNxtYearDesc": "sample string 3",
            //     "TotalRcvd": 1.1,
            //     "BudgetEstimationNxtYearFYID": 1,
            //     "BudgetEstimationDetailAddedDatetime": "2021-09-20T18:59:26.3735955+05:00",
            //     "BudgetEstimationDetailStatus": true
            // }
            HTTP.post(api.ADD_BudgetEstimation, vm.CreateBudgetObj, function (status, response) {
                if (status) {

                }
            });

        }


    }
})();