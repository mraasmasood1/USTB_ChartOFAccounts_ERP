(function () {
    'use strict';

    angular
        .module('app.chartOfAccounts')
        .controller('AddEditChartOfAccountDialogController', AddEditChartOfAccountDialogController);

    //====================  Inject   ====================//
    function AddEditChartOfAccountDialogController(api, $scope, Constants, $element, StorageService, localStorageService, KeyService, IsEdit, Obj, $state, $mdDialog, HTTP, $document, Dialog) {

        // //====================  Data   ====================//
        // var vm = this;
        // vm.IsEdit = IsEdit;
        // vm.UserInfoObj = Constants.getUserInfo();
        // vm.ThirdChartOfAccountList = [];
        // vm.SelectedChartOfAccountsObj = {};
        // vm.SelectedChartOfAccountsObj2 = {};
        // vm.ThirtChartOfAccountsearch = '';
        // vm.SelectedChartOfAccountsParentObj = {};
        // vm.ParentLevelsearch = '';

        // vm.chartOfAccountFilterObj = {
        //     "ChartOfAccountsID": null,
        //     "ChartOfAccountsCodeInteger": null,
        //     "ChartOfAccountsParentID": null,
        //     "ChartOfAccountsLevelInteger": null,
        //     "ChartOfAccountsBusinessID": null,
        //     "ChartOfAccountsIsCredited": null,
        //     "ChartOfAccountsIsDepreciated": null,
        //     "ChartOfAccountsDepreciationOfID": null,
        //     "ChartOfAccountsDepreciationPercentage": null,
        //     "ChartOfAccountsIsMonthlyDepreciation": null,
        //     "SearchQuery": null,
        //     "Pagenumber": 1,
        //     "Pagesize": 1000
        // }



        // $scope.Loading = false;

        // $scope.submitBtnActive = false;
        // vm.initislError = false;

        // // vm.campusInfo = StorageService.getItem(localStorageService, 'CAMPUS_INFO_KEY');

        // //====================  Methods   ====================//
        // vm.closeDialog = closeDialog;
        // // vm.AddExpenseType = AddExpenseType;

        // Init();

        // //====================  Methods Definations   ====================//


        // function Init() {
        //     $element.find('.demo-header-searchbox').on('keydown', function (ev) {
        //         ev.stopPropagation();
        //     });
        //     vm.ChartOfAccountLevels = Constants.GetChartOfAccountLevels();
        //     vm.tokkenKey = KeyService.getConstantsKey().TOKKEN_KEY;
        //     vm.UserInfo = StorageService.getItem(localStorageService, vm.tokkenKey, 'localStorage');
        //     vm.BusinessID = Constants.getBusinessID();
        //     console.log(vm.UserInfo);
        //     console.log(vm.ChartOfAccountLevels);


        //     if (IsEdit) {
        //         console.log(Obj);
        //         vm.SelectedChartOfAccountsObj.ChartOfAccountsID = {};
        //         vm.SelectedChartOfAccountsObj2.ChartOfAccountsID = {};
        //         GetChartOfAccountsAndLevelsForEdit(Obj);

        //     } else {
        //         vm.chartOfAccount = {
        //             "ChartOfAccountsID": null,
        //             "ChartOfAccountsLevelID": null,
        //             "ChartOfAccountsLevelInteger": null,
        //             "ChartOfAccountsTitle": null,
        //             "ChartOfAccountsDescription": null,
        //             "ChartOfAccountsParentID": null,
        //             "ChartOfAccountDetailLsit": [],
        //             "ChartOfAccountsCode": null,
        //             "ChartOfAccountsCodeInteger": null,
        //             "ChartOfAccountWithParentCode": null,
        //             "ChartOfAccountsBusinessID": vm.BusinessID,
        //             "ChartOfAccountsIsCredited": null,
        //             "ChartOfAccountsIsDepreciated": null,
        //             "ChartOfAccountsDepreciationOfID": null,
        //             "ChartOfAccountsIsMonthlyDepreciation": null,
        //             "ChartOfAccountsWillDepreciateIn": null,
        //             "ChartOfAccountsDepreciationPercentage": null,
        //             "ChartOfAccountsAddedBy": vm.UserInfoObj.AspNetUserID,
        //             "ChartOfAccountsUpdatedBy": null,
        //             "ChartOfAccountsStatus": true
        //         }
        //     }


        //     GetChartOfAccountLevels();


        // }




        // vm.GetChartOfAccountsAndLevelsForEdit = GetChartOfAccountsAndLevelsForEdit;
        // function GetChartOfAccountsAndLevelsForEdit(ChartOfAccountsID){

        //     HTTP.post(api.GetChartOfAccountsAndLevels,{"ChartOfAccountsID" : ChartOfAccountsID} , function (status, response) {
        //         if(response.data.length > 0){
        //             vm.AccountDetailObj = response.data[0];


        //             vm.chartOfAccount = {
        //                 "ChartOfAccountsID": vm.AccountDetailObj.ChartOfAccountsID,
        //                 "ChartOfAccountsLevelID": vm.AccountDetailObj.ChartOfAccountsLevelID,
        //                 "ChartOfAccountsLevelInteger": vm.AccountDetailObj.ChartOfAccountsLevelInteger,
        //                 "ChartOfAccountsTitle": vm.AccountDetailObj.ChartOfAccountsTitle,
        //                 "ChartOfAccountsDescription": vm.AccountDetailObj.ChartOfAccountsDescription,
        //                 "ChartOfAccountsParentID": vm.AccountDetailObj.ChartOfAccountsParentID,
        //                 "ChartOfAccountsCode": vm.AccountDetailObj.ChartOfAccountsCode,
        //                 "ChartOfAccountDetailLsit":[],
        //                 "ChartOfAccountsCodeInteger": vm.AccountDetailObj.ChartOfAccountsCodeInteger,
        //                 "ChartOfAccountWithParentCode": vm.AccountDetailObj.ChartOfAccountWithParentCode,
        //                 "ChartOfAccountsBusinessID": vm.BusinessID,
        //                 "ChartOfAccountsIsCredited": vm.AccountDetailObj.ChartOfAccountsIsCredited,
        //                 "ChartOfAccountsIsDepreciated": vm.AccountDetailObj.ChartOfAccountsIsDepreciated,
        //                 "ChartOfAccountsDepreciationOfID": vm.AccountDetailObj.ChartOfAccountsDepreciationOfID,
        //                 "ChartOfAccountsIsMonthlyDepreciation": vm.AccountDetailObj.ChartOfAccountsIsMonthlyDepreciation,
        //                 "ChartOfAccountsWillDepreciateIn": vm.AccountDetailObj.ChartOfAccountsWillDepreciateIn,
        //                 "ChartOfAccountsDepreciationPercentage": vm.AccountDetailObj.ChartOfAccountsDepreciationPercentage,
        //                 "ChartOfAccountsAddedBy": vm.AccountDetailObj.ChartOfAccountsAddedBy,
        //                 "ChartOfAccountsUpdatedBy": vm.UserInfoObj.AspNetUserID,
        //                 "UtilizationCode": vm.AccountDetailObj.UtilizationCode,
        //                 "ChartOfAccountsStatus": true
        //             }

        //             vm.SelectedChartOfAccountsParentObj.ChartOfAccountsID = vm.AccountDetailObj.ChartOfAccountsParentID;
        //             GetChartOfAccountsAndLevels();


        //             vm.SelectedChartOfAccountsObj.ChartOfAccountsID = vm.AccountDetailObj.DepreciationChartOFAccountID;
        //             vm.SelectedChartOfAccountsObj2.ChartOfAccountsID = vm.AccountDetailObj.ChartOfAccountsDepreciationOfID;

        //             GetChartOfAccountByParentLevelID(null, vm.ChartOfAccountLevels.LEVEL_THREE);
        //             GetChartOfAccountByParentLevelID(vm.AccountDetailObj.DepreciationChartOFAccountID, vm.ChartOfAccountLevels.LEVEL_FOUR);

        //         }

        //     })
        // }



        // vm.AddEditOrDeleteChartOfAccounts = AddEditOrDeleteChartOfAccounts;
        // function AddEditOrDeleteChartOfAccounts() {

        //     if (vm.chartOfAccount.ChartOfAccountsLevelID == vm.ChartOfAccountLevels.LEVEL_ONE) {
        //         vm.chartOfAccount.ChartOfAccountsParentID = -1;
        //         vm.chartOfAccount.ChartOfAccountsLevelInteger = -1;
        //     }

        //     vm.chartOfAccount.ChartOfAccountsParentID = vm.SelectedChartOfAccountsParentObj.ChartOfAccountsID;
        //     vm.chartOfAccount.ChartOfAccountsLevelInteger = vm.chartOfAccount.ChartOfAccountsLevelID;
        //     vm.chartOfAccount.ChartOfAccountsDepreciationOfID = vm.SelectedChartOfAccountsObj2.ChartOfAccountsID;


        //     vm.chartOfAccount.ChartOfAccountDetailLsit.push({
        //         "ChartOfAccountsTitle": vm.chartOfAccount.ChartOfAccountsTitle,
        //         "ChartOfAccountsParentID": vm.chartOfAccount.ChartOfAccountsParentID,
        //         "IsMain": true
        //     });

        //     if (vm.SelectedChartOfAccountsObj2.ChartOfAccountsID != null) {
        //         vm.chartOfAccount.ChartOfAccountDetailLsit.push({
        //             "ChartOfAccountsTitle": "Accumulated Depreciation on " + vm.chartOfAccount.ChartOfAccountsTitle,
        //             "ChartOfAccountsParentID": vm.SelectedChartOfAccountsObj2.ChartOfAccountsID,
        //             "IsMain": true
        //         });
        //     }







        //     $scope.submitBtnActive = true;
        //     vm.isLatest = false;
        //     vm.BaseURL = api.AddEditOrDeleteChartOfAccounts;
        //     console.log("chartOfAccount", vm.chartOfAccount);

        //     HTTP.post(vm.BaseURL, vm.chartOfAccount, function (status, response) {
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


        // // vm.Companies = [];
        // vm.GetChartOfAccountLevels = GetChartOfAccountLevels;
        // function GetChartOfAccountLevels(IsFirstCall) {
        //     HTTP.get(api.GetChartOfAccountLevels, function (status, response) {
        //         if (status) {
        //             vm.Levels = response.data;
        //         }
        //     })
        // }


        // //====================  Close Dialog   ====================//
        // function closeDialog() {
        //     $mdDialog.hide();
        // }




        // vm.AddEditOrDeleteBusinesses = AddEditOrDeleteBusinesses;
        // function AddEditOrDeleteBusinesses() {
        //     $scope.submitBtnActive = true;
        //     HTTP.post(api.AddEditOrDeleteBusinesses, vm.BusinessObj, function (status, respone) {
        //         if (status) {
        //             $state.reload();
        //             Dialog.ok("Successfully added")
        //         }
        //     })
        // }




        // vm.GetChartOfAccountsAndLevels = GetChartOfAccountsAndLevels;
        // function GetChartOfAccountsAndLevels() {

        //     // vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.chartOfAccount.ChartOfAccountsLevelID;

        //     // if (vm.chartOfAccount.ChartOfAccountsLevelID == vm.ChartOfAccountLevels.LEVEL_ONE) {
        //     //     vm.chartOfAccount.ChartOfAccountsParentID = -1;
        //     //     vm.chartOfAccount.ChartOfAccountsLevelInteger = -1;
        //     // }
        //     if (IsEdit == false) {
        //         vm.chartOfAccount.ChartOfAccountsIsDepreciated = false;
        //     }
        //     switch (vm.chartOfAccount.ChartOfAccountsLevelID) {




        //         case vm.ChartOfAccountLevels.GROUPING:

        //             vm.chartOfAccount.ChartOfAccountsParentID = -1;
        //             vm.chartOfAccount.ChartOfAccountsLevelInteger = -1;
        //             break;

        //         case vm.ChartOfAccountLevels.LEVEL_ONE:

        //             vm.chartOfAccount.ChartOfAccountsParentID = vm.ChartOfAccountLevels.GROUPING;
        //             // vm.chartOfAccountFilterObj.ChartOfAccountsCodeInteger = vm.ChartOfAccountLevels.GROUPING;
        //             vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.GROUPING;

        //             break;

        //         case vm.ChartOfAccountLevels.LEVEL_TWO:

        //             vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_ONE;

        //             break;

        //         case vm.ChartOfAccountLevels.LEVEL_THREE:

        //             vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_TWO;
        //             break;


        //         case vm.ChartOfAccountLevels.LEVEL_FOUR:

        //             vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_THREE;
        //             break;


        //         case vm.ChartOfAccountLevels.LEVEL_FIVE:

        //             vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_FOUR;
        //             break;

        //         default:
        //             break;
        //     }


        //     HTTP.post(api.GetChartOfAccountsAndLevels, vm.chartOfAccountFilterObj, function (status, response) {
        //         if (status) {
        //             vm.ParentLevels = response.data;
        //         }
        //     })
        // }

        // vm.GetChartOfAccountByParentLevelID = GetChartOfAccountByParentLevelID;
        // function GetChartOfAccountByParentLevelID(ChartOfAccountsParentID, LevelID) {
        //     vm.chartOfAccountFilterObj.ChartOfAccountsParentID = ChartOfAccountsParentID;
        //     vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = LevelID;
        //     HTTP.post(api.GetChartOfAccountsAndLevels, vm.chartOfAccountFilterObj, function (status, response) {
        //         if (status) {
        //             if (LevelID == vm.ChartOfAccountLevels.LEVEL_THREE) {
        //                 vm.ThirdChartOfAccountList = response.data;
        //             } else if (LevelID == vm.ChartOfAccountLevels.LEVEL_FOUR) {
        //                 vm.FourChartOfAccountList = response.data;
        //             }

        //             console.log(vm.ThirdChartOfAccountList)
        //         }
        //     })

        // }







        //====================  Data   ====================//
        var vm = this;
        vm.IsEdit = IsEdit;
        vm.IsLinkToAccumulatedDepreciation = false;
        vm.UserInfoObj = Constants.getUserInfo();
        vm.ThirdChartOfAccountList = [];
        vm.SelectedChartOfAccountsObj = {};
        vm.SelectedChartOfAccountsObj2 = {};

        vm.SelectedThirdChartOfAccountFirst = {};
        vm.SelectedFourChartOfAccountFirst = {};
        vm.SelectedAccumulatedAccountForLink = {};

        vm.ThirtChartOfAccountsearch = '';
        vm.SelectedChartOfAccountsParentObj = {};
        vm.ParentLevelsearch = '';
        vm.IsdebitOrCredit = null;



        // vm.CONSTANTD_IDS.ACCUMULATED_DEPRECIATION
        vm.CONSTANTD_IDS = {
            "ACCRUALS": 193,
            "INCOME_TAX_PAYABLE_SUPPLIERS": 195,
            "EARNEST_MONDAY_CDR": 198,
            "SALES_TAX_PAYABLE": 204,
            "SECURITY_CONTRACTORS": 207,
            "ACCUMULATED_DEP_OF_FIXED_ASSETS": 72,
            "OPERATING_FIXED_ASSETS": 54,
            "DIRECT_COST_DEPRECIATION": 738,
            "GENERAL_EXPENSE_DEPRECIATION": 294,
            "ACCUMULATED_DEPRECIATION": 72,
            "STAMP_DUTY": 211,
            "DPR_CHARGES": 210
        }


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

        // vm.campusInfo = StorageService.getItem(localStorageService, 'CAMPUS_INFO_KEY');

        //====================  Methods   ====================//
        vm.closeDialog = closeDialog;
        // vm.AddExpenseType = AddExpenseType;

        Init();

        //====================  Methods Definations   ====================//


        function Init() {
            $element.find('.demo-header-searchbox').on('keydown', function (ev) {
                ev.stopPropagation();
            });
            vm.UserTypes = Constants.getUserTypes();
            vm.ChartOfAccountLevels = Constants.GetChartOfAccountLevels();
            vm.tokkenKey = KeyService.getConstantsKey().TOKKEN_KEY;
            vm.UserInfo = StorageService.getItem(localStorageService, "UserInfo", 'localStorage');
            console.log(vm.UserInfo);
            vm.BusinessID = Constants.getBusinessID();
            console.log(vm.UserInfo);
            console.log(vm.ChartOfAccountLevels);
            // angular.element('#accountTitle').triggerHandler('click');
            GetChartOfAccountLevels(true);
            if (IsEdit) {
                console.log(Obj);

                vm.chartOfAccount = {
                    "ChartOfAccountsID": Obj.ChartOfAccountsID,
                    "ChartOfAccountsLevelID": Obj.ChartOfAccountsLevelID,
                    "ChartOfAccountsLevelInteger": Obj.ChartOfAccountsLevelInteger,
                    "ChartOfAccountsTitle": Obj.ChartOfAccountsTitle,
                    "ChartOfAccountsDescription": Obj.ChartOfAccountsDescription,
                    "ChartOfAccountsParentID": Obj.ChartOfAccountsParentID,
                    "ChartOfAccountsCode": Obj.ChartOfAccountsCode,
                    "ChartOfAccountsCodeInteger": Obj.ChartOfAccountsCodeInteger,
                    "ChartOfAccountWithParentCode": Obj.ChartOfAccountWithParentCode,
                    "ChartOfAccountsBusinessID": vm.BusinessID,
                    "ChartOfAccountsIsCredited": Obj.ChartOfAccountsIsCredited,
                    "ChartOfAccountsIsDepreciated": Obj.ChartOfAccountsIsDepreciated,
                    "ChartOfAccountsDepreciationOfID": Obj.ChartOfAccountsDepreciationOfID,
                    "ChartOfAccountsIsMonthlyDepreciation": Obj.ChartOfAccountsIsMonthlyDepreciation,
                    "ChartOfAccountsWillDepreciateIn": Obj.ChartOfAccountsWillDepreciateIn,
                    "ChartOfAccountsDepreciationPercentage": Obj.ChartOfAccountsDepreciationPercentage,
                    "ChartOfAccountsAddedBy": Obj.ChartOfAccountsAddedBy,
                    "ChartOfAccountsUpdatedBy": vm.UserInfoObj.AspNetUserID,
                    "UtilizationCode": Obj.UtilizationCode,
                    "ChartOfAccountDetailLsit": [],
                    "ChartOfAccountsStatus": true
                }

                vm.SelectedChartOfAccountsParentObj.ChartOfAccountsID = Obj.ChartOfAccountsParentID;
                // GetChartOfAccountsAndLevels();
                vm.SelectedChartOfAccountsObj.ChartOfAccountsID = {};
                vm.SelectedChartOfAccountsObj2.ChartOfAccountsID = {};

                vm.SelectedChartOfAccountsObj.ChartOfAccountsID = Obj.DepreciationChartOFAccountID;
                vm.SelectedChartOfAccountsObj2.ChartOfAccountsID = Obj.ChartOfAccountsDepreciationOfID;

                // GetChartOfAccountByParentLevelID(null, vm.ChartOfAccountLevels.LEVEL_FOUR);
                GetChartOfAccountByParentLevelID(Obj.DepreciationChartOFAccountID, vm.ChartOfAccountLevels.LEVEL_FOUR);


            } else {
                // "ChartOfAccountsParentID": null,
                vm.chartOfAccount = {
                    "ChartOfAccountsID": null,
                    "ChartOfAccountsLevelID": null,
                    "ChartOfAccountsLevelInteger": null,
                    "ChartOfAccountsTitle": null,
                    "ChartOfAccountsDescription": null,

                    "ChartOfAccountsCode": null,
                    "ChartOfAccountsCodeInteger": null,
                    "ChartOfAccountWithParentCode": null,
                    "ChartOfAccountsBusinessID": vm.BusinessID,
                    "ChartOfAccountsIsCredited": null,
                    "ChartOfAccountsIsDepreciated": null,
                    "ChartOfAccountsDepreciationOfID": null,
                    "ChartOfAccountsIsMonthlyDepreciation": null,
                    "ChartOfAccountsWillDepreciateIn": null,
                    "ChartOfAccountsDepreciationPercentage": null,
                    "ChartOfAccountsAddedBy": vm.UserInfoObj.AspNetUserID,
                    "ChartOfAccountsUpdatedBy": null,
                    "ChartOfAccountsStatus": true,
                    // "ChartOfAccountsParentID": [],
                    "ChartOfAccountDetailLsit": []
                }


            }

            // GetChartOfAccountByParentLevelID(null, vm.ChartOfAccountLevels.LEVEL_FOUR)
            // GetChartOfAccountLevels();
        }





        vm.GetChartOfAccountLevels = GetChartOfAccountLevels;
        function GetChartOfAccountLevels(IsFirstCall) {
            HTTP.get(api.GetChartOfAccountLevels, function (status, response) {
                if (status) {
                    vm.Levels = response.data;
                }
            })
        }


        vm.AddEditOrDeleteChartOfAccounts = AddEditOrDeleteChartOfAccounts;
        function AddEditOrDeleteChartOfAccounts() {


            // if (vm.IaTaxaApplicable == true) {
            //     vm.chartOfAccount.ChartOfAccountDetailLsit.push(
            //         {
            //             "ChartOfAccountsTitle": vm.chartOfAccount.ChartOfAccountsTitle,
            //             "ChartOfAccountsParentID": vm.CONSTANTD_IDS.ACCRUALS,
            //         }
            //     );
            //     vm.chartOfAccount.ChartOfAccountsLevelID = vm.ChartOfAccountLevels.LEVEL_FIVE;
            //     vm.chartOfAccount.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_FIVE;
            // }

            // vm.chartOfAccount.ChartOfAccountsLevelID = vm.ChartOfAccountLevels.LEVEL_FIVE;
            // vm.chartOfAccount.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_FIVE;

            vm.chartOfAccount.ChartOfAccountsLevelInteger = angular.copy(vm.chartOfAccount.ChartOfAccountsLevelID);

            vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                {
                    "ChartOfAccountsTitle": vm.chartOfAccount.ChartOfAccountsTitle,
                    "ChartOfAccountsParentID": vm.SelectedFourChartOfAccountFirst.ChartOfAccountsID,
                    "IsMain": true
                }
            );


            // IF Accruals not Selected and Operating Fixed Assets Selected from dropdown of level 4 

            if (vm.CONSTANTD_IDS.OPERATING_FIXED_ASSETS == vm.SelectedFourChartOfAccountFirst.ChartOfAccountsParentID) {

                // vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                //     {
                //         "ChartOfAccountsTitle": vm.chartOfAccount.ChartOfAccountsTitle,
                //         "ChartOfAccountsParentID": vm.SelectedFourChartOfAccountFirst.ChartOfAccountID,
                //     }
                // );

                // vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                //     {
                //         "ChartOfAccountsTitle": vm.chartOfAccount.ChartOfAccountsTitle,
                //         "ChartOfAccountsParentID": vm.CONSTANTD_IDS.OPERATING_FIXED_ASSETS,
                //     }
                // );

                if (vm.IsLinkToAccumulatedDepreciation == true) {

                    vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                        {
                            "ChartOfAccountsTitle": "Accumulated Depreciation on " + vm.chartOfAccount.ChartOfAccountsTitle,
                            "ChartOfAccountsParentID": vm.SelectedAccumulatedAccountForLink.ChartOfAccountsID,
                            "IsAccumulatedDepreciation": true
                        }
                    );
                }


                if (vm.IsDirectCostActive == true) {

                    vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                        {
                            "ChartOfAccountsTitle": "Depreciation Expense on " + vm.chartOfAccount.ChartOfAccountsTitle,
                            "ChartOfAccountsParentID": vm.CONSTANTD_IDS.DIRECT_COST_DEPRECIATION,
                        }
                    );
                }

                if (vm.IsGeneralAdminExpenseActive == true) {

                    vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                        {
                            "ChartOfAccountsTitle": "Depreciation Expense on " + vm.chartOfAccount.ChartOfAccountsTitle,
                            "ChartOfAccountsParentID": vm.CONSTANTD_IDS.GENERAL_EXPENSE_DEPRECIATION,
                        }
                    );
                }


            }

            // IF Accruals Selected from dropdown of level 4
            if (vm.CONSTANTD_IDS.ACCRUALS == vm.SelectedFourChartOfAccountFirst.ChartOfAccountsID) {

                // vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                //     {
                //         "ChartOfAccountsTitle": vm.chartOfAccount.ChartOfAccountsTitle,
                //         "ChartOfAccountsParentID": vm.SelectedFourChartOfAccountFirst.ChartOfAccountID,
                //         "IsMain": true
                //     }
                // );


                if (vm.IaTaxaApplicable) {

                    if (vm.INCOME_TAX_PAYABLE_SUPPLIERS == true) {

                        vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                            {
                                "ChartOfAccountsTitle": angular.copy(vm.chartOfAccount.ChartOfAccountsTitle),
                                "ChartOfAccountsParentID": vm.CONSTANTD_IDS.INCOME_TAX_PAYABLE_SUPPLIERS,
                                "IsMain": false
                            }
                        );


                    }

                    if (vm.EARNEST_MONDAY_CDR == true) {
                        vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                            {
                                "ChartOfAccountsTitle": angular.copy(vm.chartOfAccount.ChartOfAccountsTitle),
                                "ChartOfAccountsParentID": vm.CONSTANTD_IDS.EARNEST_MONDAY_CDR,
                                "IsMain": false
                            }
                        );
                    }

                    if (vm.SALES_TAX_PAYABLE == true) {
                        vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                            {
                                "ChartOfAccountsTitle": angular.copy(vm.chartOfAccount.ChartOfAccountsTitle),
                                "ChartOfAccountsParentID": vm.CONSTANTD_IDS.SALES_TAX_PAYABLE,
                                "IsMain": false
                            }
                        );
                    }

                    if (vm.SECURITY_CONTRACTORS == true) {
                        vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                            {
                                "ChartOfAccountsTitle": angular.copy(vm.chartOfAccount.ChartOfAccountsTitle),
                                "ChartOfAccountsParentID": vm.CONSTANTD_IDS.SECURITY_CONTRACTORS,
                                "IsMain": false
                            }
                        );
                    }


                    if (vm.STAMP_DUTY == true) {
                        vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                            {
                                "ChartOfAccountsTitle": vm.chartOfAccount.ChartOfAccountsTitle,
                                "ChartOfAccountsParentID": vm.CONSTANTD_IDS.STAMP_DUTY,
                                "IsMain": false
                            }
                        );
                    }


                    if (vm.DPR_CHARGES == true) {
                        vm.chartOfAccount.ChartOfAccountDetailLsit.push(
                            {
                                "ChartOfAccountsTitle": vm.chartOfAccount.ChartOfAccountsTitle,
                                "ChartOfAccountsParentID": vm.CONSTANTD_IDS.DPR_CHARGES,
                                "IsMain": false
                            }
                        );
                    }

                }

            }



            $scope.submitBtnActive = true;
            vm.isLatest = false;
            vm.BaseURL = api.AddEditOrDeleteChartOfAccounts;
            console.log("chartOfAccount", vm.chartOfAccount);
            vm.chartOfAccount.ChartOfAccountsTitle = null;
            // vm.chartOfAccount.ChartOfAccountsID 


            HTTP.post(vm.BaseURL, vm.chartOfAccount, function (status, response) {
                if (status) {
                    if (response.data != null) {
                        $scope.submitBtnActive = false;
                        if (IsEdit) {
                            Dialog.ok("Successfully Updated.");
                            $state.reload();
                            closeDialog(true);
                        } else {
                            if (response.data == "true") {
                                Dialog.ok("Successfully Added.");
                                $state.reload();
                                closeDialog(true);
                            }
                            else {
                                Dialog.ok("something went wrong");
                            }
                        }

                    } else {

                        Dialog.ok("There was an uncaught error.");
                        closeDialog(false);
                    }
                }
            });
        }


        // vm.Companies = [];
        // vm.GetChartOfAccountLevels = GetChartOfAccountLevels;
        // function GetChartOfAccountLevels(IsFirstCall) {
        //     HTTP.get(api.GetChartOfAccountLevels, function (status, response) {
        //         if (status) {
        //             vm.Levels = response.data;
        //         }
        //     })
        // }


        //====================  Close Dialog   ====================//
        function closeDialog(IsAdded) {
            $mdDialog.hide(IsAdded);
        }




        vm.AddEditOrDeleteBusinesses = AddEditOrDeleteBusinesses;
        function AddEditOrDeleteBusinesses() {
            $scope.submitBtnActive = true;
            HTTP.post(api.AddEditOrDeleteBusinesses, vm.BusinessObj, function (status, respone) {
                if (status) {
                    $state.reload();
                    Dialog.ok("Successfully added")
                }
            })
        }




        // vm.GetChartOfAccountsAndLevels = GetChartOfAccountsAndLevels;
        // function GetChartOfAccountsAndLevels() {

        //     // vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.chartOfAccount.ChartOfAccountsLevelID;

        //     // if (vm.chartOfAccount.ChartOfAccountsLevelID == vm.ChartOfAccountLevels.LEVEL_ONE) {
        //     //     vm.chartOfAccount.ChartOfAccountsParentID = -1;
        //     //     vm.chartOfAccount.ChartOfAccountsLevelInteger = -1;
        //     // }

        //     if (IsEdit == false) {
        //         vm.chartOfAccount.ChartOfAccountsIsDepreciated = false;
        //     }
        //     switch (vm.chartOfAccount.ChartOfAccountsLevelID) {




        //         case vm.ChartOfAccountLevels.GROUPING:

        //             vm.chartOfAccount.ChartOfAccountsParentID = -1;
        //             vm.chartOfAccount.ChartOfAccountsLevelInteger = -1;
        //             break;

        //         case vm.ChartOfAccountLevels.LEVEL_ONE:

        //             vm.chartOfAccount.ChartOfAccountsParentID = vm.ChartOfAccountLevels.GROUPING;
        //             // vm.chartOfAccountFilterObj.ChartOfAccountsCodeInteger = vm.ChartOfAccountLevels.GROUPING;
        //             vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.GROUPING;

        //             break;

        //         case vm.ChartOfAccountLevels.LEVEL_TWO:

        //             vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_ONE;

        //             break;

        //         case vm.ChartOfAccountLevels.LEVEL_THREE:

        //             vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_TWO;
        //             break;


        //         case vm.ChartOfAccountLevels.LEVEL_FOUR:

        //             vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_THREE;
        //             break;


        //         case vm.ChartOfAccountLevels.LEVEL_FIVE:

        //             vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_FOUR;
        //             break;

        //         default:
        //             break;
        //     }


        //     HTTP.post(api.GetChartOfAccountsAndLevels, vm.chartOfAccountFilterObj, function (status, response) {
        //         if (status) {
        //             vm.ParentLevels = response.data;
        //         }
        //     })
        // }

        vm.GetChartOfAccountByParentLevelID = GetChartOfAccountByParentLevelID;
        function GetChartOfAccountByParentLevelID(ChartOfAccountsParentID, LevelID) {



            // vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.chartOfAccount.ChartOfAccountsLevelID;

            // if (vm.chartOfAccount.ChartOfAccountsLevelID == vm.ChartOfAccountLevels.LEVEL_ONE) {
            //     vm.chartOfAccount.ChartOfAccountsParentID = -1;
            //     vm.chartOfAccount.ChartOfAccountsLevelInteger = -1;
            // }

            if (IsEdit == false) {
                vm.chartOfAccount.ChartOfAccountsIsDepreciated = false;
            }
            switch (vm.chartOfAccount.ChartOfAccountsLevelID) {




                case vm.ChartOfAccountLevels.GROUPING:

                    vm.chartOfAccount.ChartOfAccountsParentID = -1;
                    vm.chartOfAccount.ChartOfAccountsLevelInteger = -1;
                    break;

                case vm.ChartOfAccountLevels.LEVEL_ONE:

                    vm.chartOfAccount.ChartOfAccountsParentID = vm.ChartOfAccountLevels.GROUPING;
                    // vm.chartOfAccountFilterObj.ChartOfAccountsCodeInteger = vm.ChartOfAccountLevels.GROUPING;
                    vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.GROUPING;

                    break;

                case vm.ChartOfAccountLevels.LEVEL_TWO:

                    vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_ONE;

                    break;

                case vm.ChartOfAccountLevels.LEVEL_THREE:

                    vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_TWO;
                    break;


                case vm.ChartOfAccountLevels.LEVEL_FOUR:

                    vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_THREE;
                    break;


                case vm.ChartOfAccountLevels.LEVEL_FIVE:

                    vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = vm.ChartOfAccountLevels.LEVEL_FOUR;
                    break;

                default:
                    break;
            }

            if (ChartOfAccountsParentID != null) {
                vm.chartOfAccountFilterObj.ChartOfAccountsParentID = ChartOfAccountsParentID;
            }

            // vm.chartOfAccountFilterObj.ChartOfAccountsLevelInteger = LevelID;
            HTTP.post(api.GetChartOfAccountsAndLevels, vm.chartOfAccountFilterObj, function (status, response) {
                if (status) {
                    // if (LevelID == vm.ChartOfAccountLevels.LEVEL_THREE && IsForDepreciation == true) {
                    //     vm.ThirdChartOfAccountList = response.data;
                    // } else

                    // else if (LevelID == vm.ChartOfAccountLevels.LEVEL_THREE && IsForDepreciation == false) {
                    //     vm.ThirdChartOfAccountListFirstList = response.data;
                    // }
                    if (ChartOfAccountsParentID == null) {
                        vm.FourChartOfAccountList = response.data;
                        vm.Title = "Parent";
                    }

                    if (LevelID == vm.ChartOfAccountLevels.LEVEL_FOUR) {
                        // vm.Title = "Level - 4";
                        vm.FourChartOfAccountList = response.data;
                    }

                    // else if (LevelID == vm.ChartOfAccountLevels.LEVEL_FOUR ) {
                    //     vm.FourChartOfAccountListFirstList = response.data;
                    // } else
                    if (ChartOfAccountsParentID == vm.CONSTANTD_IDS.ACCUMULATED_DEP_OF_FIXED_ASSETS) {
                        vm.AccumulateDepreciationAccountList = response.data;
                    }

                    console.log(vm.ThirdChartOfAccountList);
                }
            })
        }


        vm.SetChartOfAccountsParentIDList = SetChartOfAccountsParentIDList;
        function SetChartOfAccountsParentIDList(data) {

            vm.Obj = {
                "ChartOfAccountsTitle": vm.chartOfAccount.ChartOfAccountsTitle,
                "ChartOfAccountsParentID": data,
            }

            if (vm.IaTaxaApplicable == true && vm.Obj != null) {
                var res = vm.chartOfAccount.ChartOfAccountDetailLsit.indexOf(vm.Obj);
                if (res == -1) {
                    vm.chartOfAccount.ChartOfAccountDetailLsit.push(vm.Obj);
                } else {
                    vm.chartOfAccount.ChartOfAccountDetailLsit.splice(res, 1);
                }
            } else {
                vm.chartOfAccount.ChartOfAccountDetailLsit = [];
            }
        }

        vm.SetOpeningBalanceDebitOrCredit = SetOpeningBalanceDebitOrCredit;
        function SetOpeningBalanceDebitOrCredit() {
            if (vm.IsdebitOrCredit == "debit") {
                vm.chartOfAccount.DebitAmount = vm.chartOfAccount.OpeningBalance;
                vm.chartOfAccount.CreditAmount = 0;

            } else {
                vm.chartOfAccount.DebitAmount = 0
                vm.chartOfAccount.CreditAmount = vm.chartOfAccount.OpeningBalance;
            }
        }


        vm.LevelFourChange = LevelFourChange;
        function LevelFourChange() {
            if (vm.CONSTANTD_IDS.ACCRUALS != vm.SelectedFourChartOfAccountFirst.ChartOfAccountsID) {
                vm.IaTaxaApplicable = false;
                vm.INCOME_TAX_PAYABLE_SUPPLIERS = false;
                vm.EARNEST_MONDAY_CDR = false;
                vm.SALES_TAX_PAYABLE = false;
                vm.SECURITY_CONTRACTORS = false;
                vm.chartOfAccount.ChartOfAccountDetailLsit = [];
                vm.chartOfAccount.CreditAmount = null;
                vm.chartOfAccount.DebitAmount = null;
            }

            if (vm.CONSTANTD_IDS.OPERATING_FIXED_ASSETS != vm.SelectedFourChartOfAccountFirst.ChartOfAccountsParentID) {
                vm.IsLinkToAccumulatedDepreciation = false;
                vm.SelectedAccumulatedAccountForLink = {};
            }
        }

    }
})();