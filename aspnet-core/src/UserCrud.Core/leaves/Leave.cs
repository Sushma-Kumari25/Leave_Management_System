using Abp.Domain.Entities;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace UserCrud.leaves
{
    public class Leave : Entity<int>
    {
        [Required]
        public string EmployeeName { get; set; }

        [Required]
        public string LeaveType { get; set; }

        [Required]
        public DateTime StartDate { get; set; }

        [Required]
        public DateTime EndDate { get; set; }

        public string Reason { get; set; }

        [Required]
        public string Status { get; set; } = "Pending";

        [Required]
        public DateTime CreatedDate { get; set; } = DateTime.Now;
    }
}
