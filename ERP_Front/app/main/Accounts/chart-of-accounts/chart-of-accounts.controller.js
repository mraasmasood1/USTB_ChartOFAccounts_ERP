

(function () {
    'use strict';
    angular
        .module('app.chartOfAccounts')
        .controller('ChartOfAccountsController', ChartOfAccountsController);

    /**@ INJECT */
    function ChartOfAccountsController(HTTP, $rootScope, $filter, StorageService, $mdDialog, $document, localStorageService, Constants, KeyService, api, Dialog, $http, $state) {

        // $rootScope.Uservalidation();
        //data
        var vm = this;
        vm.SearchQuery = '';



        vm.ChartOfAccountLevels = Constants.GetChartOfAccountLevels();
        vm.UserInfoObj = StorageService.getItem(localStorageService, "UserInfo", 'localStorage');
        console.log(vm.ChartOfAccountLevels);
        vm.UserTypes = Constants.getUserTypes();

        // vm.tokkenKey = KeyService.getConstantsKey().TOKKEN_KEY;
        // vm.UserInfo = StorageService.getItem(localStorageService, vm.tokkenKey, 'localStorage');
        // console.log(vm.UserInfo);
        vm.ChartOfAccountObj = {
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
            "SearchQuery": '',
            "Pagenumber": null,
            "Pagesize": null
        }

        Init();

        function Init() {
            GetChartOfAccountsAndLevels(true);


        }


        vm.postSomthing = postSomthing;
        function postSomthing() {


        }





        vm.GetChartOfAccountsAndLevels = GetChartOfAccountsAndLevels;
        vm.ChartOfAccountList = [];
        function GetChartOfAccountsAndLevels(IsFirst) {
            if (IsFirst) {
                vm.ChartOfAccountList = [];
                vm.ChartOfAccountObj.Pagenumber = 1;
                vm.ChartOfAccountObj.Pagesize = 5000;
            } else {
                vm.ChartOfAccountObj.Pagesize = vm.ChartOfAccountObj.Pagesize + 5000;
            }

            console.log(vm.ChartOfAccountObj);
            HTTP.post(api.GetChartOfAccountsAndLevels, vm.ChartOfAccountObj, function (status, response) {
                if (status) {
                    // $.each(response.data, function (i) {
                    //     vm.ChartOfAccountList.push(response.data[i]);
                    // })
                    // vm.ChartOfAccountList = $filter('orderBy')(vm.ChartOfAccountList, ['ChartOfAccountsLevelID']);
                    // console.log(vm.ChartOfAccountList)

                    vm.Colors = ["green", "blue", "orange"];
                    vm.OutPutList = [];
                    vm.TreeFiedList = Constants.treeify(response.data, "ChartOfAccountsID", "ChartOfAccountsParentID");





                    vm.data = {
                        "Grouping": {},
                        "lvlOne": {},
                        "lvlTwo": {},
                        "lvlThree": {},
                        "lvlFour": {},
                        "lvlFive": {}
                    }

                    vm.TreeFiedList.forEach(function (obj, i) {



                        // vm.data.Grouping = angular.copy(obj);
                        // console.log("THIS IS GROUPING==>", obj)

                        // obj.backgroundColor = "green";

                        vm.OutPutList.push({
                            "lvl1": { "ChartOfAccountsTitle": obj.ChartOfAccountsTitle, "UtilizationCode": obj.UtilizationCode, "ChartOfAccountsID": obj.ChartOfAccountsID, "ChartOfAccountsLevelID": obj.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj.ChartOfAccountsParentID }
                            , "lvl2": {}, "lvl3": {}, "lvl4": {}, "lvl5": {}, "lvl6": {}
                        });

                        obj.children.forEach(function (obj2, j) {
                            // obj2.backgroundColor = "blue";
                            if (j == 0) {

                                vm.OutPutList[vm.OutPutList.length - 1].lvl2 = { "ChartOfAccountsTitle": obj2.ChartOfAccountsTitle, "UtilizationCode": obj2.UtilizationCode, "ChartOfAccountsID": obj2.ChartOfAccountsID, "ChartOfAccountsLevelID": obj2.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj2.ChartOfAccountsParentID };
                            } else {

                                vm.OutPutList.push({
                                    "lvl1": { "ChartOfAccountsTitle": obj.ChartOfAccountsTitle, "UtilizationCode": obj.UtilizationCode, "ChartOfAccountsID": obj.ChartOfAccountsID, "ChartOfAccountsLevelID": obj.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj.ChartOfAccountsParentID }
                                    , "lvl2": { "ChartOfAccountsTitle": obj2.ChartOfAccountsTitle, "UtilizationCode": obj2.UtilizationCode, "ChartOfAccountsID": obj2.ChartOfAccountsID, "ChartOfAccountsLevelID": obj2.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj2.ChartOfAccountsParentID }
                                    , "lvl3": {}, "lvl4": {}, "lvl5": {}, "lvl6": {}
                                });
                                // vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, { "ChartOfAccountsObj": obj2 }, {}, {}, {}, {}] });
                            }
                            obj2.children.forEach(function (obj3, k) {
                                obj3.backgroundColor = "#07075c";
                                if (k == 0) {

                                    vm.OutPutList[vm.OutPutList.length - 1].lvl3 = { "ChartOfAccountsTitle": obj3.ChartOfAccountsTitle, "UtilizationCode": obj3.UtilizationCode, "ChartOfAccountsID": obj3.ChartOfAccountsID, "ChartOfAccountsLevelID": obj3.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj3.ChartOfAccountsParentID };
                                } else {
                                    // vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, { "ChartOfAccountsObj": obj2 }, { "ChartOfAccountsObj": obj3 }, {}, {}, {}] });
                                    vm.OutPutList.push({
                                        "lvl1": { "ChartOfAccountsTitle": obj.ChartOfAccountsTitle, "UtilizationCode": obj.UtilizationCode, "ChartOfAccountsID": obj.ChartOfAccountsID, "ChartOfAccountsLevelID": obj.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj.ChartOfAccountsParentID }
                                        , "lvl2": { "ChartOfAccountsTitle": obj2.ChartOfAccountsTitle, "UtilizationCode": obj2.UtilizationCode, "ChartOfAccountsID": obj2.ChartOfAccountsID, "ChartOfAccountsLevelID": obj2.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj2.ChartOfAccountsParentID }
                                        , "lvl3": { "ChartOfAccountsTitle": obj3.ChartOfAccountsTitle, "UtilizationCode": obj3.UtilizationCode, "ChartOfAccountsID": obj3.ChartOfAccountsID, "ChartOfAccountsLevelID": obj3.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj3.ChartOfAccountsParentID }
                                        , "lvl4": {}, "lvl5": {}, "lvl6": {}
                                    });
                                }
                                obj3.children.forEach(function (obj4, l) {
                                    // obj4.backgroundColor = "#ff05e2";
                                    if (l == 0) {
                                        vm.OutPutList[vm.OutPutList.length - 1].lvl4 = { "ChartOfAccountsTitle": obj4.ChartOfAccountsTitle, "UtilizationCode": obj4.UtilizationCode, "ChartOfAccountsID": obj4.ChartOfAccountsID, "ChartOfAccountsLevelID": obj4.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj4.ChartOfAccountsParentID };
                                    } else {
                                        // vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, { "ChartOfAccountsObj": obj2 }, { "ChartOfAccountsObj": obj3 }, { "ChartOfAccountsObj": obj4 }, {}, {}] });
                                        vm.OutPutList.push({
                                            "lvl1": { "ChartOfAccountsTitle": obj.ChartOfAccountsTitle, "UtilizationCode": obj.UtilizationCode, "ChartOfAccountsID": obj.ChartOfAccountsID, "ChartOfAccountsLevelID": obj.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj.ChartOfAccountsParentID }
                                            , "lvl2": { "ChartOfAccountsTitle": obj2.ChartOfAccountsTitle, "UtilizationCode": obj2.UtilizationCode, "ChartOfAccountsID": obj2.ChartOfAccountsID, "ChartOfAccountsLevelID": obj2.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj2.ChartOfAccountsParentID }
                                            , "lvl3": { "ChartOfAccountsTitle": obj3.ChartOfAccountsTitle, "UtilizationCode": obj3.UtilizationCode, "ChartOfAccountsID": obj3.ChartOfAccountsID, "ChartOfAccountsLevelID": obj3.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj3.ChartOfAccountsParentID }
                                            , "lvl4": { "ChartOfAccountsTitle": obj4.ChartOfAccountsTitle, "UtilizationCode": obj4.UtilizationCode, "ChartOfAccountsID": obj4.ChartOfAccountsID, "ChartOfAccountsLevelID": obj4.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj4.ChartOfAccountsParentID }
                                            , "lvl5": {}, "lvl6": {}
                                        });
                                    }
                                    obj4.children.forEach(function (obj5, m) {
                                        // obj5.backgroundColor = "#ff9900";
                                        if (m == 0) {
                                            vm.OutPutList[vm.OutPutList.length - 1].lvl5 = { "ChartOfAccountsTitle": obj5.ChartOfAccountsTitle, "UtilizationCode": obj5.UtilizationCode, "ChartOfAccountsID": obj5.ChartOfAccountsID, "ChartOfAccountsLevelID": obj5.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj4.ChartOfAccountsParentID, "OpenBlncCrdAmnt": obj5.OpenBlncCrdAmnt, "OpenBlncDebAmnt": obj5.OpenBlncDebAmnt };
                                        } else {
                                            // vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, { "ChartOfAccountsObj": obj2 }, { "ChartOfAccountsObj": obj3 }, { "ChartOfAccountsObj": obj4 }, { "ChartOfAccountsObj": obj5 }, {}] });
                                            vm.OutPutList.push({
                                                "lvl1": { "ChartOfAccountsTitle": obj.ChartOfAccountsTitle, "UtilizationCode": obj.UtilizationCode, "ChartOfAccountsID": obj.ChartOfAccountsID, "ChartOfAccountsLevelID": obj.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj.ChartOfAccountsParentID }
                                                , "lvl2": { "ChartOfAccountsTitle": obj2.ChartOfAccountsTitle, "UtilizationCode": obj2.UtilizationCode, "ChartOfAccountsID": obj2.ChartOfAccountsID, "ChartOfAccountsLevelID": obj2.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj2.ChartOfAccountsParentID }
                                                , "lvl3": { "ChartOfAccountsTitle": obj3.ChartOfAccountsTitle, "UtilizationCode": obj3.UtilizationCode, "ChartOfAccountsID": obj3.ChartOfAccountsID, "ChartOfAccountsLevelID": obj3.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj3.ChartOfAccountsParentID }
                                                , "lvl4": { "ChartOfAccountsTitle": obj4.ChartOfAccountsTitle, "UtilizationCode": obj4.UtilizationCode, "ChartOfAccountsID": obj4.ChartOfAccountsID, "ChartOfAccountsLevelID": obj4.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj4.ChartOfAccountsParentID }
                                                , "lvl5": { "ChartOfAccountsTitle": obj5.ChartOfAccountsTitle, "UtilizationCode": obj5.UtilizationCode, "ChartOfAccountsID": obj5.ChartOfAccountsID, "ChartOfAccountsLevelID": obj5.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj5.ChartOfAccountsParentID }
                                                , "lvl6": {}
                                            });
                                        }
                                        obj5.children.forEach(function (obj6, n) {
                                            // obj6.backgroundColor = "black"
                                            if (n == 0) {
                                                vm.OutPutList[vm.OutPutList.length - 1].lvl6 = { "ChartOfAccountsTitle": obj6.ChartOfAccountsTitle, "UtilizationCode": obj6.UtilizationCode, "ChartOfAccountsID": obj6.ChartOfAccountsID, "ChartOfAccountsLevelID": obj6.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj6.ChartOfAccountsParentID, "OpenBlncCrdAmnt": obj6.OpenBlncCrdAmnt, "OpenBlncDebAmnt": obj6.OpenBlncDebAmnt };
                                            } else {
                                                // vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, { "ChartOfAccountsObj": obj2 }, { "ChartOfAccountsObj": obj3 }, { "ChartOfAccountsObj": obj4 }, { "ChartOfAccountsObj": obj5 }, { "ChartOfAccountsObj": obj6 }] });
                                                vm.OutPutList.push({
                                                    "lvl1": { "ChartOfAccountsTitle": obj.ChartOfAccountsTitle, "UtilizationCode": obj.UtilizationCode, "ChartOfAccountsID": obj.ChartOfAccountsID, "ChartOfAccountsLevelID": obj.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj.ChartOfAccountsParentID }
                                                    , "lvl2": { "ChartOfAccountsTitle": obj2.ChartOfAccountsTitle, "UtilizationCode": obj2.UtilizationCode, "ChartOfAccountsID": obj2.ChartOfAccountsID, "ChartOfAccountsLevelID": obj2.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj2.ChartOfAccountsParentID }
                                                    , "lvl3": { "ChartOfAccountsTitle": obj3.ChartOfAccountsTitle, "UtilizationCode": obj3.UtilizationCode, "ChartOfAccountsID": obj3.ChartOfAccountsID, "ChartOfAccountsLevelID": obj3.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj3.ChartOfAccountsParentID }
                                                    , "lvl4": { "ChartOfAccountsTitle": obj4.ChartOfAccountsTitle, "UtilizationCode": obj4.UtilizationCode, "ChartOfAccountsID": obj4.ChartOfAccountsID, "ChartOfAccountsLevelID": obj4.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj4.ChartOfAccountsParentID }
                                                    , "lvl5": { "ChartOfAccountsTitle": obj5.ChartOfAccountsTitle, "UtilizationCode": obj5.UtilizationCode, "ChartOfAccountsID": obj5.ChartOfAccountsID, "ChartOfAccountsLevelID": obj5.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj5.ChartOfAccountsParentID }
                                                    , "lvl6": { "ChartOfAccountsTitle": obj6.ChartOfAccountsTitle, "UtilizationCode": obj6.UtilizationCode, "ChartOfAccountsID": obj6.ChartOfAccountsID, "ChartOfAccountsLevelID": obj6.ChartOfAccountsLevelID, "ChartOfAccountsParentID": obj6.ChartOfAccountsParentID, "OpenBlncCrdAmnt": obj6.OpenBlncCrdAmnt, "OpenBlncDebAmnt": obj6.OpenBlncDebAmnt }
                                                });
                                            }
                                        });
                                    });
                                });


                            });
                        });
                    });





                    // vm.TreeFiedList.forEach(function (obj, i) {



                    //     // vm.data.Grouping = angular.copy(obj);
                    //     // console.log("THIS IS GROUPING==>", obj)
                    //     obj.backgroundColor = "green";
                    //     vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, {}, {}, {}, {}, {}] });
                    //     obj.children.forEach(function (obj2, j) {
                    //         obj2.backgroundColor = "blue";
                    //         if (j == 0) {

                    //             vm.OutPutList[vm.OutPutList.length - 1].lvlList[1] = { "ChartOfAccountsObj": obj2 };
                    //         } else {
                    //             vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, { "ChartOfAccountsObj": obj2 }, {}, {}, {}, {}] });
                    //         }
                    //         obj2.children.forEach(function (obj3, k) {
                    //             obj3.backgroundColor = "#07075c";
                    //             if (k == 0) {

                    //                 vm.OutPutList[vm.OutPutList.length - 1].lvlList[2] = { "ChartOfAccountsObj": obj3 };
                    //             } else {
                    //                 vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, { "ChartOfAccountsObj": obj2 }, { "ChartOfAccountsObj": obj3 }, {}, {}, {}] });
                    //             }
                    //             obj3.children.forEach(function (obj4, l) {
                    //                 obj4.backgroundColor = "#ff05e2";
                    //                 if (l == 0) {
                    //                     vm.OutPutList[vm.OutPutList.length - 1].lvlList[3] = { "ChartOfAccountsObj": obj4 };
                    //                 } else {
                    //                     vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, { "ChartOfAccountsObj": obj2 }, { "ChartOfAccountsObj": obj3 }, { "ChartOfAccountsObj": obj4 }, {}, {}] });
                    //                 }
                    //                 obj4.children.forEach(function (obj5, m) {
                    //                     obj5.backgroundColor = "#ff9900";
                    //                     if (m == 0) {
                    //                         vm.OutPutList[vm.OutPutList.length - 1].lvlList[4] = { "ChartOfAccountsObj": obj5 };
                    //                     } else {
                    //                         vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, { "ChartOfAccountsObj": obj2 }, { "ChartOfAccountsObj": obj3 }, { "ChartOfAccountsObj": obj4 }, { "ChartOfAccountsObj": obj5 }, {}] });
                    //                     }
                    //                     obj5.children.forEach(function (obj6, n) {
                    //                         obj6.backgroundColor = "black"
                    //                         if (n == 0) {
                    //                             vm.OutPutList[vm.OutPutList.length - 1].lvlList[5] = { "ChartOfAccountsObj": obj6 };
                    //                         } else {
                    //                             vm.OutPutList.push({ "backgroundColor": vm.Colors[i], "lvlList": [{ "ChartOfAccountsObj": obj }, { "ChartOfAccountsObj": obj2 }, { "ChartOfAccountsObj": obj3 }, { "ChartOfAccountsObj": obj4 }, { "ChartOfAccountsObj": obj5 }, { "ChartOfAccountsObj": obj6 }] });
                    //                         }
                    //                     });
                    //                 });
                    //             });


                    //         });
                    //     });
                    // });


                    // setTimeout(function(){ 

                    //     $('#table_id').DataTable();
                    //  }, 3000);
                    $(document).ready(function () {
                        // $('#table_id').DataTable({
                        //     responsive: true,
                        //     fixedHeader: true
                        // });

                        $('#table_id').dataTable({
                            "iDisplayLength": 100,
                            // "dom": 'Bfrtip',
                            // "buttons": [
                            //     'copy', 'excel', 'pdf', 'csv'
                            // ]


                        });
                        // new $.fn.dataTable.FixedHeader(table);
                    });
                    console.log("vm.TreeFiedList", vm.TreeFiedList);
                    console.log("OutPutList", vm.OutPutList);
                }
            });
        }


        vm.ExportToExcel = ExportToExcel;
        function ExportToExcel() {

            var CSV = '';
            //Set Report title in first row or line
            // Add Header Rows
            //    CSV +=  ' Chart Of Accounts \r\n';
            CSV += 'Chart_of_Accounts ' + moment(new Date()).format('DD-MM-YYYY') + '\r\n';
            // add a blank line
            CSV += '\r\n';

            //This condition will generate the Label/Header
            CSV += 'Grouping,Level1,Level2,Level3,Level4,Level5\r\n';


            //1st loop is to extract each row
            for (var i = 0; i < vm.OutPutList.length; i++) {
                CSV += String(vm.OutPutList[i].lvl1.ChartOfAccountsTitle) + ',';
                if (vm.OutPutList[i].lvl1.UtilizationCode != null) {
                    CSV += ' (UC :' + String(vm.OutPutList[i].lvl1.UtilizationCode) + '),';
                }
                CSV += String(vm.OutPutList[i].lvl2.ChartOfAccountsTitle) + ',';
                if (vm.OutPutList[i].lvl2.UtilizationCode != null) {
                    CSV += ' (UC :' + String(vm.OutPutList[i].lvl2.UtilizationCode) + '),';
                }
                CSV += String(vm.OutPutList[i].lvl3.ChartOfAccountsTitle) + ',';
                if (vm.OutPutList[i].lvl3.UtilizationCode != null) {
                    CSV += ' (UC :' + String(vm.OutPutList[i].lvl3.UtilizationCode) + '),';
                }
                CSV += String(vm.OutPutList[i].lvl4.ChartOfAccountsTitle) + ',';
                if (vm.OutPutList[i].lvl4.UtilizationCode != null) {
                    CSV += ' (UC :' + String(vm.OutPutList[i].lvl4.UtilizationCode) + '),';
                }
                CSV += String(vm.OutPutList[i].lvl5.ChartOfAccountsTitle) + ',';
                if (vm.OutPutList[i].lvl5.UtilizationCode != null) {
                    CSV += ' (UC :' + String(vm.OutPutList[i].lvl5.UtilizationCode) + '),';
                }
                CSV += String(vm.OutPutList[i].lvl6.ChartOfAccountsTitle) + ',';
                if (vm.OutPutList[i].lvl6.UtilizationCode != null) {
                    CSV += ' (UC :' + String(vm.OutPutList[i].lvl6.UtilizationCode) + '),';
                }
                //add a line break after each row
                CSV += '\r\n';

            }



            // Footer
            // for (var i = 0; i < FooterList.length; i++) {
            //     CSV += FooterList[i] + '\r\n';
            // }
            // CSV += '\r\n';


            //Generate a file name
            // var fileName = "MyReport_";
            //this will remove the blank-spaces from the title and replace it with an underscore
            var fileName = 'Chart_of_Accounts_' + moment(new Date()).format('DD-MM-YYYY');

            //Initialize file format you want csv or xls
            // var uri = 'data:text/csv;charset=utf-8,' + escape(CSV);
            var uri = URL.createObjectURL(new Blob([CSV], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8" }));

            // Now the little tricky part.
            // you can use either>> window.open(uri);
            // but this will not work in some browsers
            // or you will not get the correct file extension    

            //this trick will generate a temp <a /> tag
            var link = document.createElement("a");
            link.href = uri;

            //set the visibility hidden so it will not effect on your web-layout
            link.style = "visibility:hidden";
            link.download = fileName + ".csv";

            //this part will append the anchor tag and remove it after automatic click
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }



        // vm.ExportToExcel = ExportToExcel;
        // function ExportToExcel() {


        //     var ReportTitle = "Chart_of_Accounts" + moment(new Date()).format('DD-MM-YYYY');

        //     var HeaderList = [];
        //     // HeaderList.push(",,, Students");
        //     // // HeaderList.push(",,, Total :" + vm.CampusStrengthList.length);

        //     // HeaderList.push();

        //     var FooterList = [];
        //     // FooterList.push();
        //     // item.lvl1.UtilizationCode
        //     var IncludeColumnList = [];
        //     IncludeColumnList.push({ ColumnPropertyName: 'ChartOfAccountsTitle', ColumnName: 'ChartOfAccountsTitle' });
        //     // IncludeColumnList.push({ ColumnPropertyName: 'StudentName', ColumnName: 'Name' });
        //     // IncludeColumnList.push({ ColumnPropertyName: 'FatherName', ColumnName: 'Father Name' });


        //     // IncludeColumnList.push({ ColumnPropertyName: 'FatherContactINQ', ColumnName: 'Father Contact' });
        //     // IncludeColumnList.push({ ColumnPropertyName: 'ClassINQ', ColumnName: 'Class' });
        //     // IncludeColumnList.push({ ColumnPropertyName: 'SectionINQ', ColumnName: 'Section' });
        //     // IncludeColumnList.push({ ColumnPropertyName: 'RemarksINQ', ColumnName: 'Remarks' });




        //     var fileName = "Students_" + moment(new Date()).format('DD-MM-YYYY');

        //     Constants.JSONToCSVConvertor(vm.OutPutList, ReportTitle, true, HeaderList, FooterList, IncludeColumnList, fileName);
        // }





        vm.AddEditChartOfAccount = AddEditChartOfAccount;
        function AddEditChartOfAccount(ev, IsEdit, Obj) {
            $mdDialog.show({
                controller: 'AddEditChartOfAccountDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/chart-of-accounts/add-edit-chart-of-accounts/add-edit-chart-of-accounts-dialog.html',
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

        vm.DeleteChartOfAccount = DeleteChartOfAccount;
        function DeleteChartOfAccount(ChartOfAccountsID) {

            Dialog.confirm("Are you sure you want to delete?", function (IsConfirm) {
                if (IsConfirm) {

                    vm.IsDeleteing = true;
                    HTTP.post(api.AddEditOrDeleteChartOfAccounts, { "ChartOfAccountsID": ChartOfAccountsID, "ChartOfAccountsStatus": false }, function (status, response) {
                        if (status) {
                            if (response.data != null) {
                                vm.IsDeleteing = false;
                                Dialog.ok("Successfully Deleted.");
                                $state.reload();
                            } else {

                                Dialog.ok("There was an uncaught error.");
                                $mdDialog.hide();
                            }
                        }
                    });

                }
            })


        }

        vm.AccountDetail = AccountDetail;
        function AccountDetail(ChartOfAccountsID) {
            Constants.setObjByKey("ChartOfAccountsID", ChartOfAccountsID);
            $state.go("app.detailOfAccout")
        }


        vm.AddEditBalances = AddEditBalances
        function AddEditBalances(ev, Obj, index) {
            $mdDialog.show({
                controller: 'AddEditBalancesDialogController',
                controllerAs: 'vm',
                templateUrl: 'app/main/Accounts/chart-of-accounts/add-edit-balances/add-edit-balances.html',
                parent: angular.element($document.body),
                targetEvent: ev,
                fullscreen: true,
                multiple: true,
                clickOutsideToClose: false,
                locals: {
                    event: ev,
                    Obj: Obj
                }
            }).then(function (res) {
                if (typeof res != 'undefined' && res != null) {
                    vm.OutPutList[index].lvl6.OpenBlncCrdAmnt = res.DebitAmount;
                    vm.OutPutList[index].lvl6.OpenBlncDebAmnt = res.CreditAmount;
                }

            });
        }

        vm.AddEditUOC = AddEditUOC;
        function AddEditUOC(COA_ID, UOC, index) {
            vm.BaseURL = api.AddEditUOC + "?coid=" + COA_ID + "&UOC=" + UOC;
            HTTP.get(vm.BaseURL, function (status, respone) {
                if (status) {
                    vm.OutPutList[index].lvl6.UtilizationCode = UOC;
                }
            });
        }

        vm.CreateChartOfAccount = CreateChartOfAccount;
        function CreateChartOfAccount(obj) {
            Constants.setObjByKey("SelectedLevelFour", obj);
            // $state.go('app.AddEditVoucher')
            $state.go('app.AddEditVoucher', { 'isedit': 2 })
        }


    }
})();