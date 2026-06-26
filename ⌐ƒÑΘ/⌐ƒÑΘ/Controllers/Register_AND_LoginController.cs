    using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Hosting;
using Microsoft.EntityFrameworkCore;
using System.IO;
using System.Threading.Tasks;
using System;
using راحل.Models;
using راحل.DTOs;

namespace راحل.Controllers
{
    public class Register_AND_LoginController : Controller
    {
        private readonly ApplicationDbContext _context;
        private readonly IWebHostEnvironment _webHostEnvironment;

        public Register_AND_LoginController(ApplicationDbContext context, IWebHostEnvironment webHostEnvironment)
        {
            _context = context;
            _webHostEnvironment = webHostEnvironment;
        }

        // ==========================================
        // 1. تسجيل الدخول (Login)
        // ==========================================
        [HttpGet]
        public IActionResult Login()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            if (!ModelState.IsValid)
            {
                return View(dto);
            }

            // البحث عن المستخدم (سواء بإيميل أو رقم قومي)
            var user = await _context.UserAccounts
                .FirstOrDefaultAsync(u =>
                    (u.Email == dto.Email || u.driver!.NationalNumber == dto.NationalId)
                    && u.Password == dto.Password);

            if (user == null)
            {
                ModelState.AddModelError(string.Empty, "البيانات المدخلة غير صحيحة");
                return View(dto);
            }

            // التوجيه بناءً على نوع الحساب
            if (user.Role == "Passenger")
            {
                return RedirectToAction("Index", "Home");
            }
            else if (user.Role == "Driver")
            {
                return RedirectToAction("DriverDashboard", "Home"); // لوحة تحكم السائق
            }

            return RedirectToAction("Index", "Home");
        }

        // ==========================================
        // 2. تسجيل حساب راكب (Register Passenger)
        // ==========================================
        [HttpGet]
        public IActionResult RegisterPassenger()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> RegisterPassenger(RegisterPassengerDto dto)
        {
            if (!ModelState.IsValid) return View(dto);

            if (dto.Password != dto.ConfirmPassword)
            {
                ModelState.AddModelError("ConfirmPassword", "كلمات المرور غير متطابقة.");
                return View(dto);
            }

            bool emailExists = await _context.UserAccounts.AnyAsync(u => u.Email == dto.Email);
            if (emailExists)
            {
                ModelState.AddModelError("Email", "البريد الإلكتروني مسجل بالفعل.");
                return View(dto);
            }

            // 1. إنشاء حساب المستخدم 
            var userAccount = new UserAccount
            {
                Email = dto.Email,
                Password = dto.Password,
                Role = "Passenger"
            };

            // 2. إنشاء بيانات الراكب 
            var passenger = new Passenger
            {
                Name = dto.Name,
                NationalId = dto.NationalId,
                userAccount = userAccount
            };

            _context.Passengers.Add(passenger);
            await _context.SaveChangesAsync();

            return RedirectToAction("Login", "Register_AND_LoginController");
        }

        // ==========================================
        // 3. تسجيل حساب سائق (Register Driver)
        // ==========================================
        [HttpGet]
        public IActionResult RegisterDriver()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> RegisterDriver(RegisterDriverDto dto)
        {
            if (!ModelState.IsValid) return View(dto);

            bool emailExists = await _context.UserAccounts.AnyAsync(u => u.Email == dto.Email);
            if (emailExists)
            {
                ModelState.AddModelError("Email", "البريد الإلكتروني مسجل بالفعل.");
                return View(dto);
            }

            // رفع الصور
            string driverLicensePath = await UploadFileAsync(dto.DriverLicense, "licenses");
            string carLicensePath = await UploadFileAsync(dto.CarLicense, "car_licenses");
            string criminalRecordPath = await UploadFileAsync(dto.CriminalRecord, "criminal_records");
            string personalIdPath = await UploadFileAsync(dto.PersonalIdCardImage, "personal_ids");

            // 1. إنشاء حساب المستخدم للسائق
            var userAccount = new UserAccount
            {
                Email = dto.Email,
                Password = dto.Password,
                Role = "Driver"
            };

            // 2. إنشاء بيانات السائق 
            var driver = new Driver
            {
                Name = dto.Name,
                Phone = Request.Form["Phone"].ToString() ?? "",
                NationalNumber = Request.Form["NationalNumber"].ToString() ?? "",

                DriverLicensePath = driverLicensePath,
                CarLicensePath = carLicensePath,
                CriminalRecordPath = criminalRecordPath,
                PersonalIdCardImagePath = personalIdPath,
                CarBrand_and_type = Request.Form["CarBrand_and_type"].ToString() ?? "",

                userAccount = userAccount
            };

            // 3. إنشاء سيارة جديدة وربطها بالسائق
            var car = new Car
            {
                CarModel = dto.CarModel,
                CarPlate = Request.Form["PlateNumber"].ToString() ?? "",

                //  دي قيم مبدئية مطلوبة
                From = "N/A",
                To = "N/A",
                VehicleNumber = Request.Form["PlateNumber"].ToString() ?? "",
                VehicleType = "Car",
                DepartureTime = "N/A",
                Price = 0
            };

            driver.car = car; // ربط السيارة بالسائق

            _context.Drivers.Add(driver);
            await _context.SaveChangesAsync();

            return RedirectToAction("Login", "Register_AND_LoginControllers");
        }

        // ==========================================
        // دالة مساعدة لرفع الملفات
        // ==========================================
        private async Task<string> UploadFileAsync(Microsoft.AspNetCore.Http.IFormFile file, string folderName)
        {
            if (file == null || file.Length == 0) return string.Empty;

            string uploadsFolder = Path.Combine(_webHostEnvironment.WebRootPath, "uploads", folderName);
            if (!Directory.Exists(uploadsFolder)) Directory.CreateDirectory(uploadsFolder);

            string uniqueFileName = Guid.NewGuid().ToString() + "_" + Path.GetFileName(file.FileName);
            string filePath = Path.Combine(uploadsFolder, uniqueFileName);

            using (var fileStream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(fileStream);
            }

            return $"/uploads/{folderName}/{uniqueFileName}";
        }
    }
}