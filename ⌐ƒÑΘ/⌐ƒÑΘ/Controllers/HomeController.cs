using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using راحل.Models;

namespace راحل.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;

        public HomeController(ILogger<HomeController> logger)
        {
            _logger = logger;
        }

        public IActionResult Index() => View();
        public IActionResult BusResults() => View();
        public IActionResult BusTicket() => View();
        public IActionResult CarResults() => View();
        public IActionResult CreateAccount() => View();
        public IActionResult DriverDashboard() => View();
        public IActionResult DriverLogin() => View();
        public IActionResult DriverRegister() => View();
        public IActionResult Privacy() => View();
        public IActionResult Login() => View();
        public IActionResult Payment() => View();
        public IActionResult RahalDashboard() => View();
        public IActionResult Ticket() => View();
        public IActionResult Trein() => View();

        // تم دمج دالتين ForgotPassword في دالة واحدة لحل التعارض
        public IActionResult ForgotPassword(string? type)
        {
            if (!string.IsNullOrEmpty(type))
            {
                ViewBag.Type = type;
            }
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}