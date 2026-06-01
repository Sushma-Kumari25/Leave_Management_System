using AutoMapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UserCrud.leaves.Dtos;

namespace UserCrud.leaves
{
    public class LeaveMapperProfile : Profile
    {
        public LeaveMapperProfile()
        {
            CreateMap<Leave, LeaveDto>();

            CreateMap<LeaveCreateDto, Leave>();

            CreateMap<LeaveUpdateDto, Leave>();
        }
    }
}
