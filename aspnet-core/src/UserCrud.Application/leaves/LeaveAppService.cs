using Abp.Application.Services;
using Abp.Domain.Repositories;
using Abp.UI;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UserCrud.leaves.Dtos;

namespace UserCrud.leaves
{
    public class LeaveAppService : ApplicationService, ILeaveAppService
    {
        private readonly IRepository<Leave, int> _leaveRepository;

        public LeaveAppService(IRepository<Leave, int> leaveRepository)
        {
            _leaveRepository = leaveRepository;
        }

        public async Task<List<LeaveDto>> GetAll()
        {
            var leaves = await _leaveRepository
                .GetAllListAsync();

            return ObjectMapper.Map<List<LeaveDto>>(leaves);
        }

        public async Task<LeaveDto> GetById(int id)
        {
            var leave = await _leaveRepository.GetAsync(id);

            return ObjectMapper.Map<LeaveDto>(leave);
        }

        public async Task Create(LeaveCreateDto input)
        {
            if (input.EndDate < input.StartDate)
            {
                throw new UserFriendlyException(
                    "End Date cannot be earlier than Start Date");
            }

            var leave = ObjectMapper.Map<Leave>(input);

            leave.Status = "Pending";
            leave.CreatedDate = DateTime.Now;

            await _leaveRepository.InsertAsync(leave);
        }

        public async Task Update(LeaveUpdateDto input)
        {
            if (input.EndDate < input.StartDate)
            {
                throw new UserFriendlyException(
                    "End Date cannot be earlier than Start Date");
            }

            var leave = await _leaveRepository.GetAsync(input.Id);

            leave.EmployeeName = input.EmployeeName;
            leave.LeaveType = input.LeaveType;
            leave.StartDate = input.StartDate;
            leave.EndDate = input.EndDate;
            leave.Reason = input.Reason;
            leave.Status = input.Status;

            await _leaveRepository.UpdateAsync(leave);
        }

        public async Task Delete(int id)
        {
            await _leaveRepository.DeleteAsync(id);
        }
    }
}
