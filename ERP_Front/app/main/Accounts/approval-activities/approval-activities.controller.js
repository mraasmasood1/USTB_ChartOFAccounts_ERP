(function () {
    'use strict';

    angular
        .module('app.approvalactivities')
        .controller('ApprovalActivitiesController', ApprovalActivitiesController);


    //====================  Inject   ====================//
    function ApprovalActivitiesController( $state, Dialog,  Constants, HTTP,  $rootScope,  api) {

        var vm = this;


        Init();


        // $rootScope
        // .$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams, options)
        // { 
        //     console.log("fromState = " , fromState)
        //     console.log("toState = " , toState);
        //     if(fromState.name == 'app.main_dashboard' && toState.name == 'app.approvalactivities' ){
        //         Constants.setObjByKey("CampusIdForApprovalActivitiesFromDashboard", query.OracleStudentID);
        //     }else{
        //         Constants.setObjByKey("Student_id_for_package_info", query.OracleStudentID);
        //     }  
            
        // });




        function Init() {

            console.log("$rootScope.state.current.name",$rootScope.state.current.name);
            vm.UserInfo = Constants.getObjByKey("UserInfo");
            vm.ApprovalList = [];
            vm.SearchQuery = null;
            vm.Pagenumber = 1;
            vm.Pagesize = 100;
            vm.loading = false;
            vm.IslLoadMore = false;
            vm.ApprovalStatus = null;
            vm.UserInfoObj = Constants.getUserInfo();
            vm.UserTypes = Constants.getUserTypes();
            GetTransactionsForApprovals(3,true);

        }

        vm.ExportToExcel = ExportToExcel;
        function ExportToExcel( ) {
 
            var fileName = "Approval_History_" + moment(vm.TodayDate).format('DD-MM-YYYY');

            var tableDi = angular.element('#PrintDiv');
           

            angular.element(tableDi).table2excel({
                exclude: ".noExl",
                name: "Approval History",
                filename: fileName + ".xls",
                fileext: ".xls",
                exclude_img: true,
                exclude_links: true,
                exclude_inputs: true,
                preserveColors: true
            });

         


        }
        vm.Print = Print;
        function Print(divName) {
            var divText = null;
            divText = document.getElementById(divName).outerHTML;
            var myWindow = window.open('', '', '');
            var doc = myWindow.document;
            doc.open();
            doc.write(divText);
            doc.close();
        }

    


        vm.toggleMultipleSelect = toggleMultipleSelect;

        function toggleMultipleSelect(IsSelectAll) {
            $.each(vm.ApprovalList, function (i) {
                vm.ApprovalList[i].IsSelected = IsSelectAll;
            });

        }

        // vm.SelectSingleApprovalHistory = SelectSingleApprovalHistory;

        // function SelectSingleApprovalHistory(IsSeleted) {
        //     if (IsSeleted)
        //         vm.SelectedPackingListCount++;
        //     else
        //         vm.SelectedPackingListCount--;

        // }

        vm.MarkTransactionApprovalByUserTypeID = MarkTransactionApprovalByUserTypeID;
        function MarkTransactionApprovalByUserTypeID(approval) {

            vm.loading = true;
            var isAnyItemSelected = false;
            var isAnyItemSelected2 = false;
            var requestObj = {};
            requestObj.ApprovalsList = [];
            $.each(vm.ApprovalList, function (i) {
                if (vm.ApprovalList[i].IsSelected == true) {
                    isAnyItemSelected = true;
                    requestObj.ApprovalsList.push(
                        {
                            "TransactionID": vm.ApprovalList[i].TransactionID,
                            "UserTypeID": vm.UserInfoObj.UserTypeID,
                            "ApprovalTypeID": approval,
                            "AspNetUserID":  vm.UserInfoObj.AspNetUserID
                        }
                    );
                }
            });
            var url =  api.MarkTransactionApprovalByUserTypeID;
            console.log("requestObj", requestObj);
            if (isAnyItemSelected == true) {
                HTTP.post(url, requestObj, function (status, response) {
                    vm.loading = false;
                    if (status) {
                        $state.reload();
                    } else {

                    }
                });
            }
            else {
                vm.loading = false;
                Dialog.ok("No Item Selected");
            }
          
        }

        vm.GetTransactionsForApprovals = GetTransactionsForApprovals;
        function GetTransactionsForApprovals(ApprovalTypeID, IsFirst) {
           
                vm.ApprovalTypeID = ApprovalTypeID;
                if (IsFirst) {
                    vm.Pagenumber = 1;
                    //vm.Pagesize = 50;
                    vm.ApprovalList = [];
                } else {
                    vm.Pagenumber++;
                }

                vm.loading = true;
                var url =  api.GetTransactionsForApprovals 
                + "?UserTypeID=" + vm.UserInfo.UserTypeID 
                + "&ApprovalTypeID=" + vm.ApprovalTypeID 
                + "&Pagenumber=" + vm.Pagenumber 
                + "&Pagesize=" + vm.Pagesize;
                HTTP.get(url, function (status, response) {

                    vm.loading = false;
                    if (status) {
                        if (response.data.length != 0)
                            vm.IslLoadMore = true;

                        $.each(response.data, function (i) {
                            response.data[i].TotalFees = response.data[i].AdmissionFee + response.data[i].MiscFee + response.data[i].TutionFee  ;
                            vm.ApprovalList.push(response.data[i]);

                        });
                        // vm.ApprovalList = response.data;
                        console.log(" vm.ApprovalList", vm.ApprovalList);
                    }
                });
           
        }

    }



})();