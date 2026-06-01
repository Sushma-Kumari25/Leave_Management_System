using Abp.Application.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UserCrud.leaves.Dtos;

namespace UserCrud.leaves
{
    public interface ILeaveAppService : IApplicationService
    {
        Task<List<LeaveDto>> GetAll();

        Task<LeaveDto> GetById(int id);

        Task Create(LeaveCreateDto input);

        Task Update(LeaveUpdateDto input);

        Task Delete(int id);
    }
}
