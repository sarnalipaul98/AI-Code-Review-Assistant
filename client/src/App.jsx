
import { useState } from "react";
import Editor from "@monaco-editor/react";
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";
import {
  Code2,
  LayoutDashboard,
  History,
  Settings,
  Plus,
  ArrowLeft,
  Eye,
  EyeOff
} from "lucide-react";

let completionProvidersRegistered = false;

function handleEditorMount(editor, monaco) {
  if (completionProvidersRegistered) return;

  completionProvidersRegistered = true;

  const suggestions = {
    javascript: [
      ["console", "console", "JavaScript console"],
      ["log", "console.log", "Print output"],
      ["warn", "console.warn", "Display warning"],
      ["error", "console.error", "Display error"],
      ["const", "const ${1:name} = ${2:value};", "Declare constant"],
      ["let", "let ${1:name} = ${2:value};", "Declare variable"],
      ["function", "function ${1:name}() {\n\t${2}\n}", "Create function"],
      ["Array", "Array", "Array object"],
      ["JSON", "JSON", "JSON object"],
      ["Promise", "Promise", "Promise object"],
      ["async", "async", "Async keyword"],
      ["await", "await", "Await keyword"]
    ],

    python: [
      ["print", "print(${1:value})", "Display output"],
      ["input", "input(${1:prompt})", "Get user input"],
      ["import", "import ${1:module}", "Import module"],
      ["from", "from ${1:module} import ${2:name}", "Import from module"],
      ["def", "def ${1:function_name}():\n\t${2:pass}", "Create function"],
      ["class", "class ${1:ClassName}:\n\t${2:pass}", "Create class"],
      ["for", "for ${1:item} in ${2:items}:\n\t${3:pass}", "For loop"],
      ["if", "if ${1:condition}:\n\t${2:pass}", "If statement"],
      ["range", "range(${1:10})", "Generate range"],
      ["len", "len(${1:value})", "Get length"],
      ["math", "math", "Math module"],
      ["random", "random", "Random module"],
      ["sqrt", "sqrt(${1:number})", "Square root"]
    ],

    cpp: [
  ["include", "#include <${1:iostream}>", "Include a library"],
  ["iostream", "#include <iostream>", "Input and output library"],
  ["main", "int main() {\n\t${1}\n\treturn 0;\n}", "Main function"],
  ["cout", "cout << ${1:value};", "Print output"],
  ["cin", "cin >> ${1:value};", "Take user input"],
  ["endl", "endl", "Print newline"],
  ["using", "using namespace std;", "Use standard namespace"],
  ["int", "int ${1:variable};", "Integer variable"],
  ["float", "float ${1:variable};", "Float variable"],
  ["double", "double ${1:variable};", "Double variable"],
  ["string", "string ${1:variable};", "String variable"],
  ["char", "char ${1:variable};", "Character variable"],
  ["if", "if (${1:condition}) {\n\t${2}\n}", "If statement"],
  ["else", "else {\n\t${1}\n}", "Else statement"],
  ["for", "for (int i = 0; i < ${1:10}; i++) {\n\t${2}\n}", "For loop"],
  ["while", "while (${1:condition}) {\n\t${2}\n}", "While loop"],
  ["class", "class ${1:ClassName} {\npublic:\n\t${2}\n};", "Create class"],
  ["public", "public:", "Public access modifier"],
  ["private", "private:", "Private access modifier"],
  ["return", "return ${1:0};", "Return statement"]
],
    c: [
      ["printf", "printf(\"${1:Hello World}\\n\");", "Print output"],
      ["scanf", "scanf(\"%d\", &${1:value});", "Read input"],
      ["include", "#include <${1:stdio.h}>", "Include header"],
      ["stdio.h", "stdio.h", "Standard input/output"],
      ["stdlib.h", "stdlib.h", "Standard library"],
      ["string.h", "string.h", "String library"],
      ["int", "int", "Integer type"],
      ["float", "float", "Float type"],
      ["char", "char", "Character type"],
      ["main", "int main() {\n\t${1:return 0;}\n}", "Main function"],
      ["if", "if (${1:condition}) {\n\t${2}\n}", "If statement"],
      ["for", "for (int i = 0; i < ${1:10}; i++) {\n\t${2}\n}", "For loop"],
      ["malloc", "malloc(${1:size})", "Dynamic memory allocation"],
      ["free", "free(${1:pointer})", "Free allocated memory"],
      ["printf", "printf(\"${1:value}\");", "Print output"]
    ]
  };

  Object.entries(suggestions).forEach(([language, items]) => {
    monaco.languages.registerCompletionItemProvider(language, {
      triggerCharacters: ["."],

      provideCompletionItems: () => ({
        suggestions: items.map(([label, insertText, detail]) => ({
          label,
          kind: monaco.languages.CompletionItemKind.Function,
          insertText,
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          detail
        }))
      })
    });
  });
}

function App() {
  const [page, setPage] = useState("login");
  const [reviewHistory, setReviewHistory] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [severityFilter, setSeverityFilter] = useState("All");
const [selectedReview, setSelectedReview] = useState(null);
  const [newPassword, setNewPassword] = useState("");
const [confirmNewPassword, setConfirmNewPassword] = useState("");
const [showNewPassword, setShowNewPassword] = useState(false);
const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [profileName, setProfileName] = useState("");
const [profileEmail, setProfileEmail] = useState("");
const [currentPassword, setCurrentPassword] = useState("");
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [showLoginPassword, setShowLoginPassword] = useState(false);
const [showRegisterPassword, setShowRegisterPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [language, setLanguage] = useState("JavaScript");
  const [code, setCode] = useState("");
  const [reviewResults, setReviewResults] = useState([]);
const [issuesFound, setIssuesFound] = useState(0);
const [aiReview, setAiReview] = useState(null);
const [totalReviews, setTotalReviews] = useState(0);
const [totalIssues, setTotalIssues] = useState(0);

const [criticalIssues, setCriticalIssues] = useState(0);
const [highIssues, setHighIssues] = useState(0);
const [mediumIssues, setMediumIssues] = useState(0);
const [lowIssues, setLowIssues] = useState(0);
const fetchReviewHistory = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "`${API_BASE_URL}/api/reviews/history`",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (response.ok) {
      setReviewHistory(data.reviews || []);
    } else {
      alert(data.message || "Failed to load review history");
    }
  } catch (error) {
    alert("Server connection failed");
  }
};
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {!["login", "register", "forgot"].includes(page) && (
  <div className="md:hidden fixed top-4 right-4 z-50">
    <button
      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      className="text-white text-3xl bg-slate-800 px-3 py-1 rounded-lg"
    >
      ⋮
    </button>

    {mobileMenuOpen && (
      <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-700 rounded-xl p-4 space-y-4 shadow-xl">
        <p
          onClick={() => {
            setPage("dashboard");
            setMobileMenuOpen(false);
          }}
          className="cursor-pointer"
        >
          Dashboard
        </p>

        <p
          onClick={() => {
            setPage("history");
            setMobileMenuOpen(false);
          }}
          className="cursor-pointer"
        >
          Review History
        </p>

        <p
          onClick={() => {
            setPage("settings");
            setMobileMenuOpen(false);
          }}
          className="cursor-pointer"
        >
          Settings
        </p>
      </div>
    )}
  </div>
)}

      {!["login", "register", "forgot"].includes(page) && (
  <aside className="w-60 bg-slate-900 p-6 hidden md:block">

    <h2 className="text-xl font-bold text-blue-400 mb-10">
      <Code2 className="inline mr-2" />
      CodeReview
    </h2>

    <nav className="space-y-6 text-slate-300">

      <p onClick={() => setPage("dashboard")} className="cursor-pointer">
        Dashboard
      </p>

     <p
  onClick={() => setPage("history")}
  className="cursor-pointer hover:text-blue-400"
>
  Review History
</p>

      <button
  onClick={() => setPage("settings")}
  className="cursor-pointer hover:text-blue-400"
>
  Settings
</button>

    </nav>

  </aside>
)}
        

      <main className="flex-1 p-8">

        
{page === "login" ? (
  <div className="max-w-md mx-auto mt-20 bg-slate-900 p-8 rounded-xl border border-slate-800">
    <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
    <p className="text-slate-400 mb-6">Login to your account</p>

    <input
      type="email"
      placeholder="Email Address"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="w-full p-3 mb-4 rounded-lg bg-slate-800 border border-slate-700"
    />

    <div className="relative mb-4">
  <input
    type={showLoginPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="w-full p-3 pr-12 rounded-lg bg-slate-800 border border-slate-700"
  />

  <button
    type="button"
    onClick={() => setShowLoginPassword(!showLoginPassword)}
    className="absolute right-4 top-3 text-slate-400"
  >
    {showLoginPassword ? <EyeOff size={20} /> : <Eye size={20} />}
  </button>
</div>

    
<button
  onClick={async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email, password })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login successful!");
      setPage("dashboard");

    } catch (error) {
      alert("Unable to connect to backend");
    }
  }}
  className="w-full bg-blue-600 p-3 rounded-lg"
>
  Login
</button>


    <div className="text-right mb-5">
  <button
  type="button"
  onClick={() => setPage("forgot")}
  className="text-blue-400 text-sm hover:text-blue-300"
>
  Forgot Password?
</button>
</div>

    <p className="text-center text-slate-400 mt-5">
      Don't have an account?{" "}
      <button onClick={() => setPage("register")} className="text-blue-400">
        Register
      </button>
    </p>
  </div>
) : page === "forgot" ? (

  <div className="max-w-md mx-auto mt-20 bg-slate-900 p-8 rounded-xl border border-slate-800">

    <h1 className="text-3xl font-bold mb-2">Reset Password</h1>

    <p className="text-slate-400 mb-6">
      Enter your new password.
    </p>

    <div className="relative mb-4">
      <input
        type={showNewPassword ? "text" : "password"}
        placeholder="New Password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        className="w-full p-3 pr-12 rounded-lg bg-slate-800 border border-slate-700"
      />

      <button
        type="button"
        onClick={() => setShowNewPassword(!showNewPassword)}
        className="absolute right-4 top-3 text-slate-400"
      >
        {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>

    <div className="relative mb-4">
      <input
        type={showConfirmNewPassword ? "text" : "password"}
        placeholder="Confirm New Password"
        value={confirmNewPassword}
        onChange={(e) => setConfirmNewPassword(e.target.value)}
        className="w-full p-3 pr-12 rounded-lg bg-slate-800 border border-slate-700"
      />

      <button
        type="button"
        onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
        className="absolute right-4 top-3 text-slate-400"
      >
        {showConfirmNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>

    <button
      onClick={() => {
        if (!newPassword || !confirmNewPassword) {
          alert("Please fill all fields");
        } else if (newPassword.length < 7) {
          alert("Password must be at least 7 characters");
        } else if (newPassword !== confirmNewPassword) {
          alert("Passwords do not match");
        } else {
          alert("Password reset successful!");
          setPassword(newPassword);
          setNewPassword("");
          setConfirmNewPassword("");
          setPage("login");
        }
      }}
      className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg"
    >
      Reset Password
    </button>

    <p className="text-center text-slate-400 mt-5">
      Remember your password?{" "}
      <button
        onClick={() => setPage("login")}
        className="text-blue-400"
      >
        Login
      </button>
    </p>

  </div>

) : page === "register" ? (

  <div className="max-w-md mx-auto mt-10 bg-slate-900 p-8 rounded-xl border border-slate-800">
    <h1 className="text-2xl font-bold mb-6">Create Account</h1>

    <input
      type="text"
      placeholder="Full Name"
      value={name}
      onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z ]/g, ""))}
      className="w-full p-3 mb-4 rounded-lg bg-slate-800 border border-slate-700"
    />

    <input
      type="email"
      placeholder="Email Address"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="w-full p-3 mb-4 rounded-lg bg-slate-800 border border-slate-700"
    />

   <div className="relative mb-4">
  <input
    type={showRegisterPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="w-full p-3 pr-12 rounded-lg bg-slate-800 border border-slate-700"
  />

  <button
    type="button"
    onClick={() => setShowRegisterPassword(!showRegisterPassword)}
    className="absolute right-4 top-3 text-slate-400"
  >
    {showRegisterPassword ? <EyeOff size={20} /> : <Eye size={20} />}
  </button>
</div>

    <input
      type="password"
      placeholder="Confirm Password"
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
      className="w-full p-3 mb-4 rounded-lg bg-slate-800 border border-slate-700"
    />

    
<button
  onClick={async () => {
    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    if (password.length < 7) {
      alert("Password must be at least 7 characters");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registration successful! Please login.");

      setPassword("");
      setConfirmPassword("");
      setPage("login");

    } catch (error) {
      alert("Unable to connect to backend.");
    }
  }}
  className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg"
>
  Register
</button>

    <p className="text-center text-slate-400 mt-5">
      Already have an account?{" "}
      <button onClick={() => setPage("login")} className="text-blue-400">
        Login
      </button>
    </p>
  </div>


) : page === "dashboard" ? (
  <div>
    <div className="flex justify-between items-center mb-2">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setEmail("");
          setPassword("");
          setPage("login");
        }}
        className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
      >
        Logout
      </button>
    </div>

    <p className="text-slate-400 mb-8">
      Welcome back! Here is your code review overview.
    </p>

    {/* Review Statistics */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
      <StatCard title="Total Reviews" value={totalReviews} />
      <StatCard title="Total Issues" value={totalIssues} />
      <StatCard title="Critical Issues" value={criticalIssues} />
      <StatCard title="High Issues" value={highIssues} />
      <StatCard title="Medium Issues" value={mediumIssues} />
      <StatCard title="Low Issues" value={lowIssues} />
    </div>

    {/* Recent Review */}
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6">
      <h2 className="text-xl font-bold mb-4">
        Recent Review
      </h2>

      {aiReview ? (
        <>
          <p className="text-slate-300 mb-2">
            {aiReview.summary}
          </p>

          <p className="text-slate-400">
            Quality: {aiReview.overallQuality}
          </p>
        </>
      ) : (
        <p className="text-slate-400">
          No recent reviews available. Start your first code review!
        </p>
      )}
    </div>

    {/* New Review */}
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
      <h2 className="text-xl font-bold mb-3">
        Start a New Code Review
      </h2>

      <p className="text-slate-400 mb-5">
        Submit your source code and detect programming issues.
      </p>

      <button
        onClick={() => setPage("new-review")}
        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
      >
        <Plus className="inline mr-2" size={18} />
        Add New Review
      </button>
    </div>
  </div>

  ) : page === "history" ? (
  <div className="w-full">
    <h1 className="text-3xl font-bold mb-6">Review History</h1>
    <button
  onClick={fetchReviewHistory}
  className="bg-blue-600 px-4 py-2 rounded-lg mb-5"
>
  Refresh History
</button>

    <div className="flex gap-3 mb-6">
      <input
        type="text"
        placeholder="Search by language..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="bg-slate-800 border border-slate-700 rounded-lg p-3 w-full"
      />
<select
  value={severityFilter}
  onChange={(e) => setSeverityFilter(e.target.value)}
  className="bg-slate-800 border border-slate-700 rounded-lg p-3"
>
  <option value="All">All Severities</option>
  <option value="Critical">Critical</option>
  <option value="High">High</option>
  <option value="Medium">Medium</option>
  <option value="Low">Low</option>
</select>
      <button
        onClick={fetchReviewHistory}
        className="bg-blue-600 px-5 rounded-lg"
      >
        Load History
      </button>
    </div>

    {reviewHistory
      .filter((review) => {
  const matchesSearch = review.language
    ?.toLowerCase()
    .includes(searchTerm.toLowerCase());

  const issues = review.aiReview?.issues || [];

  const matchesSeverity =
    severityFilter === "All" ||
    issues.some((issue) => {
      const severity = issue.severity;

      if (severityFilter === "Critical")
        return severity === "Critical" || severity === "Error";

      if (severityFilter === "High")
        return severity === "High" || severity === "Warning";

      if (severityFilter === "Medium")
        return severity === "Medium";

      if (severityFilter === "Low")
        return severity === "Low" || severity === "Info";

      return true;
    });

  return matchesSearch && matchesSeverity;
})
      .map((review) => (
        <div
          key={review._id}
          className="bg-slate-900 border border-slate-800 rounded-xl p-5 mb-4"
        >
          <h2 className="text-lg font-bold">{review.language}</h2>

          <p className="text-slate-400 mt-2">
            Issues Found: {review.issuesFound}
          </p>

          <p className="text-slate-400">
            Date: {new Date(review.createdAt).toLocaleString()}
          </p>

          <button
  onClick={() => {
    setSelectedReview(review);
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }}
  className="text-blue-400 mt-3 mr-5"
>
  View Details
</button>

          <button
            onClick={async () => {
              if (!window.confirm("Delete this review?")) return;

              const token = localStorage.getItem("token");

              const response = await fetch(
                `${API_BASE_URL}/api/reviews/${review._id}`,
                {
                  method: "DELETE",
                  headers: {
                    Authorization: `Bearer ${token}`
                  }
                }
              );

              if (response.ok) {
                setReviewHistory((prev) =>
                  prev.filter((item) => item._id !== review._id)
                );
                alert("Review deleted successfully");
              } else {
                alert("Failed to delete review");
              }
            }}
            className="text-red-400 mt-3"
          >
            Delete
          </button>
        </div>
      ))}

    {reviewHistory.length === 0 && (
      <p className="text-slate-400">No review history found.</p>
    )}

    {selectedReview && (
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mt-6">
        <h2 className="text-xl font-bold mb-4">Review Details</h2>

        <p>Language: {selectedReview.language}</p>
        <p>Issues: {selectedReview.issuesFound}</p>

        <h3 className="font-bold mt-4">Submitted Code</h3>
        <pre className="bg-slate-800 p-4 rounded-lg overflow-x-auto mt-2">
          {selectedReview.code}
        </pre>

        <button
          onClick={() => setSelectedReview(null)}
          className="text-blue-400 mt-4"
        >
          Close Details
        </button>
      </div>
    )}
  </div>

  ) : page === "settings" ? (
  <div className="max-w-2xl">
    <button onClick={() => setPage("dashboard")} className="text-blue-400 mb-6">
      <ArrowLeft className="inline mr-2" size={18} />
      Back to Dashboard
    </button>

    <h1 className="text-3xl font-bold mb-6">My Profile</h1>

    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5">
      <div>
        <label className="block mb-2">Full Name</label>
        <input
  type="text"
  placeholder="Enter your name"
  value={profileName}
  onChange={(e) => setProfileName(e.target.value)}
  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3"
/>
      </div>

      <div>
        <label className="block mb-2">Email Address</label>
        <input
  type="email"
  placeholder="Enter your email"
  value={profileEmail}
  onChange={(e) => setProfileEmail(e.target.value)}
  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3"
/>
      </div>

      <button
  onClick={async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: profileName,
          email: profileEmail
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Profile update failed");
        return;
      }

      localStorage.setItem("user", JSON.stringify(data.user));
      setName(data.user.name);
      setEmail(data.user.email);

      alert("Profile updated successfully!");
    } catch (error) {
      alert("Server connection failed");
    }
  }}
  className="bg-blue-600 px-6 py-3 rounded-lg"
>
  Save Profile
</button>
    </div>

    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mt-6 space-y-4">
      <h2 className="text-xl font-bold">Change Password</h2>

      <input
  type="password"
  placeholder="Current Password"
  value={currentPassword}
  onChange={(e) => setCurrentPassword(e.target.value)}
  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3"
/>

      <input
  type="password"
  placeholder="New Password"
  value={newPassword}
  onChange={(e) => setNewPassword(e.target.value)}
  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3"
/>

      <input
  type="password"
  placeholder="Confirm New Password"
  value={confirmNewPassword}
  onChange={(e) => setConfirmNewPassword(e.target.value)}
  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3"
/>

      <button
  onClick={async () => {
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      alert("Please fill all password fields.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      alert("New passwords do not match.");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_BASE_URL}/api/auth/change-password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            currentPassword,
            newPassword
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Password change failed");
        return;
      }

      alert("Password changed successfully!");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (error) {
      alert("Server connection failed");
    }
  }}
  className="bg-green-600 px-6 py-3 rounded-lg"
>
  Update Password
</button>
    </div>
  </div>


) : page === "results" ? (

  <div className="bg-slate-950 text-white p-6">
    <button
      onClick={() => setPage("dashboard")}
      className="text-blue-400 mb-6"
    >
      <ArrowLeft className="inline mr-2" />
      Back to Dashboard
    </button>

    <h1 className="text-3xl font-bold mb-6">Code Review Results</h1>

    {aiReview ? (
      <>
        <div className="bg-slate-900 p-6 rounded-xl mb-6">
          <h2 className="text-xl font-bold mb-3">Review Summary</h2>
          <p>{aiReview.summary}</p>
          <p className="mt-3">Quality: {aiReview.overallQuality}</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl mb-6">
          <h2 className="text-xl font-bold mb-4">Detected Issues</h2>
          {aiReview.issues?.map((item, index) => (
            <div key={index} className="border-b border-slate-700 py-4">
              <p className="font-bold">{item.title}</p>
              <p>Severity: {item.severity}</p>
              <p>Line: {item.line}</p>
              <p>{item.explanation}</p>
              <p className="text-green-400">{item.suggestion}</p>
            </div>
            
          ))}
        </div>
        {/* Performance Recommendations */}
<div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mt-6">
  <h2 className="text-xl font-semibold mb-4">
    Performance Recommendations
  </h2>

  {aiReview?.performanceRecommendations?.map((item, index) => (
    <p key={index} className="text-slate-300 mb-2">
      • {item}
    </p>
  ))}
</div>
{/* Code Explanation */}
<div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mt-6">
  <h2 className="text-xl font-semibold mb-4">
    Code Explanation
  </h2>

  <p className="text-slate-300">
    {aiReview?.codeExplanation || "No explanation available."}
  </p>
</div>
{/* Refactoring Suggestions */}
<div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mt-6">
  <h2 className="text-xl font-semibold mb-4">
    Refactoring Suggestions
  </h2>

  {aiReview?.refactoringSuggestions?.map((item, index) => (
    <p key={index} className="text-slate-300 mb-2">
      • {item}
    </p>
  ))}
</div>

        <div className="bg-slate-900 p-6 rounded-xl mb-6">
          <h2 className="text-xl font-bold mb-3">Best Practices</h2>
          {aiReview.bestPractices?.map((item, index) => (
            <p key={index}>{item}</p>
          ))}
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-3">Improved Code</h2>
          <pre className="whitespace-pre-wrap">{aiReview.improvedCode}</pre>
        </div>
        <div className="mt-8">
  <button
    onClick={() => setPage("dashboard")}
    className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
  >
    <ArrowLeft className="inline mr-2" size={18} />
    Back to Dashboard
  </button>
</div>
      </>
      
    ) : (
      <p>No review results available.</p>
    )}
  </div>
) : (

          <>
            <button
              onClick={() => setPage("dashboard")}
              className="text-blue-400 mb-8"
            >
              <ArrowLeft className="inline mr-2" size={18} /> Back to Dashboard
            </button>

            <h1 className="text-3xl font-bold mb-2">New Code Review</h1>
            <p className="text-slate-400 mb-8">Paste your source code below.</p>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <label className="block mb-3">Programming Language</label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 mb-6"
              >
                <option>JavaScript</option>
                <option>Python</option>
                <option>C++</option>
                <option>C</option>
              </select>

              <label className="block mb-3">Upload Code File</label>

<input
  type="file"
  accept=".js,.py,.c,.cpp,.cc,.cxx,.txt"
  onChange={(e) => {
    const file = e.target.files[0];

    if (!file) return;

   const allowedExtensions = [
  ".js", ".py", ".c", ".cpp", ".cc", ".cxx", ".txt"
];

    const fileName = file.name.toLowerCase();
const extension = "." + fileName.split(".").pop();

const extensionLanguage = {
  ".js": "JavaScript",
  ".py": "Python",
  ".c": "C",
  ".cpp": "C++",
  ".cc": "C++",
  ".cxx": "C++",
  ".txt": null
};

if (!(extension in extensionLanguage)) {
  alert("Unsupported file type.");
  e.target.value = "";
  return;
}

if (
  extensionLanguage[extension] &&
  extensionLanguage[extension] !== language
) {
  alert("Please select the matching programming language.");
  e.target.value = "";
  return;
}
    const isValidFile = allowedExtensions.some(
      (ext) => fileName.endsWith(ext)
    );

    if (!isValidFile) {
      alert("Invalid file type. Upload JS, Python, C, C++ or TXT files.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("File size must be less than 2 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setCode(reader.result);
      alert("File uploaded successfully!");
    };

    reader.onerror = () => {
      alert("Unable to read the selected file.");
    };

    reader.readAsText(file);
  }}
  className="w-full mb-6 text-slate-300"
/>
<p className="text-xs text-slate-400 mb-6">
  Supported files: JS, PY, C, CPP, CC, CXX, TXT | Maximum size: 2 MB
</p>


<div className="flex justify-between items-center mb-3">
  <label className="block">Write or Paste Your Code</label>

  <button
    type="button"
    onClick={async () => {
      try {
        const pastedCode = await navigator.clipboard.readText();
        setCode(pastedCode);
      } catch (error) {
        alert("Unable to access clipboard. Please use Ctrl + V.");
      }
    }}
    className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg text-sm"
  >
    Paste Code
  </button>
</div>

              <Editor
  height="320px"
  onMount={handleEditorMount}
  language={
  language === "C++" ? "cpp" : language.toLowerCase()
}
  theme="vs-dark"
  value={code}
  onChange={(value) => setCode(value || "")}
  options={{
    minimap: { enabled: false },
    fontSize: 14,
    automaticLayout: true,
    scrollBeyondLastLine: false,
    wordWrap: "on",
    tabSize: 4
  }}
/>

              

<button
  onClick={async () => {
    if (!code.trim()) {
      alert("Please enter your code.");
      return;
    }
if (!["JavaScript", "Python", "C", "C++"].includes(language)) {
  alert("Supported languages: JavaScript, Python, C and C++.");
  return;
}

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login again.");
      setPage("login");
      return;
    }

    try {
      // Step 1: Submit code
      const response = await fetch(
        `${API_BASE_URL}/api/reviews/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ code, language })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Code submission failed");
        return;
      }

      // Step 2: Run static analysis
      const analysisResponse = await fetch(
        `${API_BASE_URL}/api/reviews/analyze`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            reviewId: data.review._id
          })
        }
      );

      const analysisData = await analysisResponse.json();

      if (!analysisResponse.ok) {
        alert(analysisData.message || "Analysis failed");
        return;
      }

      // Step 3: Generate code review
const aiResponse = await fetch(
  `${API_BASE_URL}/api/reviews/ai-review`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      reviewId: data.review._id
    })
  }
);

const aiData = await aiResponse.json();

if (!aiResponse.ok) {
  alert(aiData.message || "Code review failed");
  return;
}

// Step 4: Save results for display
setReviewResults(analysisData.results || []);
setIssuesFound(analysisData.issuesFound || 0);
setAiReview(aiData.aiReview);
// Update dashboard statistics
const issues = aiData.aiReview.issues || [];

setTotalReviews(prev => prev + 1);

setTotalIssues(issues.length);

setCriticalIssues(
  issues.filter(item => item.severity === "Critical" || item.severity === "Error").length
);

setHighIssues(
  issues.filter(item => item.severity === "High" || item.severity === "Warning").length
);

setMediumIssues(
  issues.filter(item => item.severity === "Medium").length
);

setLowIssues(
  issues.filter(item => item.severity === "Low" || item.severity === "Info").length
);
setCode("");
setPage("results");
      

    } catch (error) {
      alert("Unable to connect to backend.");
    }
  }}
  className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg mt-5"
>
  Submit Code
</button>


            </div>
          </>
        )}

      </main>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <p className="text-slate-400">{title}</p>
      <h2 className="text-3xl font-bold mt-3">{value}</h2>
    </div>
  );
}

export default App;
