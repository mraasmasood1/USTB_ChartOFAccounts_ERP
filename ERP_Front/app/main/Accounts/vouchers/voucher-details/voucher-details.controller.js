(function () {
    'use strict';

    angular
        .module('app.VoucherDetails')
        .controller('VouchersDetailsController', VouchersDetailsController);

    //====================  Inject   ====================//
    function VouchersDetailsController(api, $scope, Constants, $mdDialog, HTTP, $filter) {

        //====================  Data   ====================//
        var vm = this;
        vm.PrintNote = null;
        vm.ChartOfAccountLevels = Constants.GetChartOfAccountLevels();
        vm.BusinessID = Constants.getBusinessID();
        vm.TransactionObj = Constants.getObjByKey("VoucherDetailObj");


        var urlSearchParams = new URLSearchParams(window.location.search);
        var params = Object.fromEntries(urlSearchParams.entries());
        console.log(params);

        // vm.TransactionObj = Obj;
        $scope.Loading = false;

        $scope.submitBtnActive = false;
        vm.initislError = false;

        //====================  Methods   ====================//
        vm.closeDialog = closeDialog;

        Init();

        function Init() {
            GetTransactionDetails(vm.TransactionObj.TransactionID, null, null)
        }
        //====================  Close Dialog   ====================//
        function closeDialog() {
            $mdDialog.hide();
        }



        vm.printArry = [];
        // var Arrylength = 0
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
                    vm.TransactionObj.DetailsObj = response.data;
                    vm.TotalDr = 0;
                    vm.TotalCr = 0;
                    $.each(vm.TransactionObj.DetailsObj.TransactionDetailsList, function (i) {
                        vm.TotalDr = vm.TotalDr + vm.TransactionObj.DetailsObj.TransactionDetailsList[i].DebitAmount;
                        vm.TotalCr = vm.TotalCr + vm.TransactionObj.DetailsObj.TransactionDetailsList[i].CreditAmount;
                    })
                    console.log("vm.TransactionObj", vm.TransactionObj);
                    // if (vm.TransactionObj.TransactionDetailsList.length < 42) {
                    //     var Arrylength = 42 - vm.TransactionObj.TransactionDetailsList.length;
                    // }
                    // for (var index = 0; index < Arrylength; index++) {
                    //     vm.printArry.push(index)
                    // }
                    // console.log(vm.printArry);
                }
            })
        }

        vm.SelectBankAccount = SelectBankAccount;
        function SelectBankAccount(item) {
            // if(item.ChartOfAccountsParentID == 139) // cash at bank
            if (item.Level_4_COA_ID == 139 && vm.SelectedBankAccount == null) // cash at bank
            {
                item.IsSelectedBank = true;
                vm.SelectedBankAccount = item.level5;
                vm.SelectedBankAmount = (item.DebitAmount > 0 ? item.DebitAmount : item.CreditAmount);
            }
        }


        var a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
        var b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

        vm.inWords = inWords;
        function inWords(num) {
            // console.log(Math.round(num*100)/100);
            return Constants.covertWords(parseFloat(Math.round(num * 100) / 100));
        }



        vm.print = print;
        function print() {

            var myClone = $('#PrintID').clone();
            myClone.find("#Note").append("         <p  id=\"Note\" style=\"text-align: center;padding: 5px;font-weight: bolder;background-color: rgb(1, 71, 200);color: white;\">Press Ctrl + p buttons to print         </p>");
            var w = window.open();
            w.document.write(myClone.html());
            // w.print();
            // w.close();
        }













        String.prototype.splice = function (idx, rem, str) {
            return this.slice(0, idx) + str + this.slice(idx + Math.abs(rem));
        };

        function ngram_insert(n, ins, input) {
            var output = "";
            var i = 0;
            var lastSpace = "";
            while (i < input.length) {
                if (i > 0 && i % n == 0) {

                    if (input[i + 1] == " ") {
                        output += ins;
                    } else {
                        var LoopStart = true;
                        var currentIndex = i;
                        while (LoopStart) {
                            currentIndex = currentIndex - 1;
                            if (input[currentIndex] == " ") {
                                // output += ins;
                                output = output.splice(currentIndex, 0, "\n");
                                LoopStart = false;
                            }
                        }
                    }
                }
                output += input[i];
                i++;
            }

            return output;
        }



        if (vm.TransactionObj.ChequeAmountInWords != null) {
            var output = ngram_insert(60, "\n", vm.TransactionObj.ChequeAmountInWords);


            setTimeout(function () {
                document.getElementById("InWords").innerText = output + " rupees only";
            }, 2000);
        }
        

        // setTimeout(() => {
        //     document.getElementById("InWords").innerText = output + " only";    
        // }, 2000);

        var outputDate = $filter('date')(vm.TransactionObj.VoucherDate, "ddMMyyyy");
        vm.NewDate = "";
        var Loop = true;
        for (var index = 0; index < outputDate.length; index++) {
            vm.NewDate += outputDate[index] + " ";
        }

        console.log(vm.NewDate)
        // while (Loop) {
        //     vm.NewDate += ;
        // }
        vm.PrintCheque = PrintCheque;

        function PrintCheque(tableId) {

            // var printContents = document.getElementById("PrintChequeID").innerHTML;
            var myClone = $('#PrintChequeID').clone();
            myClone.find("#ChequeNote").append("         <p  id=\"Note\" style=\"text-align: center;padding: 5px;font-weight: bolder;background-color: rgb(1, 71, 200);color: white;\">Press Ctrl + p buttons to print         </p>");

            var w = window.open();
            w.document.write(myClone.html());

            // var win = window.open('', 'PrintWindow');
            // win.document.write(document.getElementById("PrintChequeID").innerHTML);
            // win.print()
        }




    }
})();