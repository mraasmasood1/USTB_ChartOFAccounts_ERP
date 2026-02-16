using POS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace POS.BLL
{
    public class ManagementHelper
    {
        public class AddOrEditCompanyFinancialYears
        {
            public int? CompanyFinancialYearID { get; set; }
            public string CompanyFinancialYearTitle { get; set; }
            public DateTime? CompanyFinancialYearStartsFrom { get; set; }
            public DateTime? CompanyFinancialYearEndsAt { get; set; }
            public string CompanyFinancialYearDescription { get; set; }
            public string CompanyFinancialYearAddedBy { get; set; }
            public string CompanyFinancialYearUpdatedBy { get; set; }
            public bool? CompanyFinancialYearStatus { get; set; }
            public int? CompanyID { get; set; }
        }

        public class AddOrEditCompanyHomeCurrencies
        {
            public int? CompanyHomeCurrencyID { get; set; }
            public string CompanyHomeCurrencyTitle { get; set; }
            public string CompanyHomeCurrencyAddedBy { get; set; }
            public string CompanyHomeCurrencyUpdatedBy { get; set; }
            public bool? CompanyHomeCurrencyStatus { get; set; }
        }

        public class AddOrEditCompanyTypes
        {
            public int? CompanyTypeID { get; set; }
            public string CompanyTypeTitle { get; set; }
            public string CompanyTypeAddedBy { get; set; }
            public string CompanyTypeUpdatedBy { get; set; }
            public bool? CompanyTypeStatus { get; set; }
        }

        public class AddOrEditCountries
        {
            public int? CountryID { get; set; }
            public string CountryTitle { get; set; }
            public bool? Status { get; set; }
        }

        public class AddOrEditStates
        {
            public int? StateID { get; set; }
            public string StateTitle { get; set; }
            public int? CountryID { get; set; }
            public bool? Status { get; set; }
        }

        public class AddOrEditCities
        {
            public int? CityID { get; set; }
            public string CityTitle { get; set; }
            public int? StateID { get; set; }
            public bool? Status { get; set; }
        }

        public class AddOrEditAreas
        {
            public int? AreaID { get; set; }
            public string AreaTitle { get; set; }
            public int? CityID { get; set; }
            public bool? Status { get; set; }
        }
    }
}