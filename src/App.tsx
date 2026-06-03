import { useState } from 'react';  
import { 
  BookOpen, 
  FileText, 
  ShoppingCart, 
  LogOut, 
  Trash2, 
  Plus, 
  Lock, 
  Mail, 
  GraduationCap, 
  DollarSign, 
  Check, 
  X, 
  ChevronRight,
  Filter
} from 'lucide-react';

interface Course {  
  id: number;  
  title: string;  
  description: string;  
  price: number;  
  category: string;  
}  
  
interface Note {  
  id: number;  
  title: string;  
  description: string;  
  price: number;  
  category: string;  
}  
  
interface CartItem {  
  id: number;  
  title: string;  
  price: number;  
  type: 'course' | 'note';  
}  
  
const MathClubWebsite = () => {  
  // Authentication state  
  const [isLoggedIn, setIsLoggedIn] = useState(false);  
  const [isAdmin, setIsAdmin] = useState(false);  
  const [email, setEmail] = useState('');  
  const [password, setPassword] = useState('');  
  const [loginError, setLoginError] = useState('');  
  
  // Admin form state  
  const [newCourse, setNewCourse] = useState({ title: '', description: '', price: '', category: 'Algebra' });  
  const [newNote, setNewNote] = useState({ title: '', description: '', price: '', category: 'Calculus' });  
  
  // Filtering state
  const [courseFilter, setCourseFilter] = useState('All Categories');
  const [noteFilter, setNoteFilter] = useState('All Categories');
    
  // Data state  
  const [courses, setCourses] = useState<Course[]>([  
    { id: 1, title: 'Algebra Fundamentals', description: 'Master the basics of algebraic expressions and equations', price: 29.99, category: 'Algebra' },  
    { id: 2, title: 'Calculus Essentials', description: 'Learn derivatives, integrals, and their applications', price: 39.99, category: 'Calculus' },  
    { id: 3, title: 'Geometry Mastery', description: 'Explore shapes, theorems, and geometric proofs', price: 34.99, category: 'Geometry' },  
    { id: 4, title: 'Statistics & Probability', description: 'Understand data analysis and probability concepts', price: 32.99, category: 'Statistics' },  
  ]);  
    
  const [notes, setNotes] = useState<Note[]>([  
    { id: 1, title: 'Algebra Cheat Sheet', description: 'Quick reference for algebra formulas', price: 9.99, category: 'Algebra' },  
    { id: 2, title: 'Calculus Problem Set', description: 'Practice problems with solutions', price: 14.99, category: 'Calculus' },  
    { id: 3, title: 'Geometry Theorems', description: 'Essential theorems and proofs', price: 12.99, category: 'Geometry' },  
    { id: 4, title: 'Statistics Formulas', description: 'Key formulas for statistical analysis', price: 8.99, category: 'Statistics' },  
  ]);  
    
  // Cart state  
  const [cart, setCart] = useState<CartItem[]>([]);  
  const [showCart, setShowCart] = useState(false);  
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
    
  // Handle login  
  const handleLogin = (e: React.FormEvent) => {  
    e.preventDefault();  
      
    // Admin credentials  
    if (email === 'mdmahdimubasshir@gmail.com' && password === 'mahdi2774') {  
      setIsLoggedIn(true);  
      setIsAdmin(true);  
      setLoginError('');  
      return;  
    }  
      
    // Student credentials (mock)  
    if (email && password) {  
      setIsLoggedIn(true);  
      setIsAdmin(false);  
      setLoginError('');  
      return;  
    }  
      
    setLoginError('Invalid credentials');  
  };  
    
  // Handle logout  
  const handleLogout = () => {  
    setIsLoggedIn(false);  
    setIsAdmin(false);  
    setEmail('');  
    setPassword('');  
    setCart([]);  
    setShowCart(false);  
    setCheckoutSuccess(false);
  };  
    
  // Add item to cart  
  const addToCart = (item: Course | Note, type: 'course' | 'note') => {  
    // Check if already in cart
    if (cart.some(cartItem => cartItem.id === item.id && cartItem.type === type)) {
      alert(`"${item.title}" is already in your cart.`);
      return;
    }

    const cartItem: CartItem = {  
      id: item.id,  
      title: item.title,  
      price: item.price,  
      type  
    };  
      
    setCart([...cart, cartItem]);  
    setShowCart(true);  
    setCheckoutSuccess(false);
  };  
    
  // Remove item from cart  
  const removeFromCart = (id: number, type: 'course' | 'note') => {  
    setCart(cart.filter(item => !(item.id === id && item.type === type)));  
  };  
    
  // Add new course  
  const addCourse = () => {  
    if (newCourse.title && newCourse.description && newCourse.price) {  
      const course: Course = {  
        id: courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1,  
        title: newCourse.title,  
        description: newCourse.description,  
        price: parseFloat(newCourse.price),  
        category: newCourse.category  
      };  
        
      setCourses([...courses, course]);  
      setNewCourse({ title: '', description: '', price: '', category: 'Algebra' });  
    }  
  };  
    
  // Add new note  
  const addNote = () => {  
    if (newNote.title && newNote.description && newNote.price) {  
      const note: Note = {  
        id: notes.length > 0 ? Math.max(...notes.map(n => n.id)) + 1 : 1,  
        title: newNote.title,  
        description: newNote.description,  
        price: parseFloat(newNote.price),  
        category: newNote.category  
      };  
        
      setNotes([...notes, note]);  
      setNewNote({ title: '', description: '', price: '', category: 'Calculus' });  
    }  
  };  
    
  // Handle checkout mock
  const handleCheckout = () => {
    setCart([]);
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutSuccess(false);
      setShowCart(false);
    }, 4000);
  };

  // Calculate cart total  
  const cartTotal = cart.reduce((total, item) => total + item.price, 0);  

  // Filter items
  const filteredCourses = courseFilter === 'All Categories' 
    ? courses 
    : courses.filter(c => c.category === courseFilter);

  const filteredNotes = noteFilter === 'All Categories' 
    ? notes 
    : notes.filter(n => n.category === noteFilter);
    
  // Render login form  
  if (!isLoggedIn) {  
    return (  
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100 flex items-center justify-center p-4">  
        <div className="bg-white rounded-2xl shadow-xl border border-indigo-50 p-8 max-w-md w-full relative overflow-hidden">  
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-blue-600"></div>
          
          <div className="text-center mb-8">  
            <div className="inline-flex p-3 bg-indigo-50 rounded-xl text-indigo-600 mb-3">
              <GraduationCap className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Shuvro's Math Club</h1>  
            <p className="text-gray-600">Login to unlock expert math courses and notes</p>  
          </div>  
            
          <form onSubmit={handleLogin} className="space-y-5">  
            <div>  
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>  
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Mail className="h-5 w-5" />
                </span>
                <input  
                  type="email"  
                  id="email"  
                  value={email}  
                  onChange={(e) => setEmail(e.target.value)}  
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"  
                  placeholder="name@example.com"  
                  required  
                />  
              </div>
            </div>  
              
            <div>  
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>  
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <Lock className="h-5 w-5" />
                </span>
                <input  
                  type="password"  
                  id="password"  
                  value={password}  
                  onChange={(e) => setPassword(e.target.value)}  
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"  
                  placeholder="••••••••"  
                  required  
                />  
              </div>
            </div>  
              
            {loginError && (  
              <div className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-lg border border-red-100">{loginError}</div>  
            )}  
              
            <button  
              type="submit"  
              className="w-full bg-indigo-600 text-white py-3 px-4 rounded-xl hover:bg-indigo-700 transition duration-200 font-semibold shadow-md shadow-indigo-100 hover:shadow-lg flex items-center justify-center gap-2"  
            >  
              Sign In <ChevronRight className="h-4 w-4" />
            </button>  
              
            <div className="text-center text-xs text-gray-500 mt-6 bg-gray-50 p-3.5 rounded-xl border border-gray-100 space-y-1">  
              <p className="font-semibold text-gray-700">Demo Accounts Available:</p>
              <p>🔑 <strong className="text-indigo-600">Admin:</strong> mdmahdimubasshir@gmail.com / mahdi2774</p>  
              <p>🔑 <strong className="text-indigo-600">Student:</strong> any email & password</p>  
            </div>  
          </form>  
        </div>  
      </div>  
    );  
  }  
  
  // Render admin panel  
  if (isAdmin) {  
    return (  
      <div className="min-h-screen bg-gray-50 flex flex-col">  
        <header className="bg-gradient-to-r from-indigo-700 to-indigo-900 text-white shadow-md sticky top-0 z-10">  
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">  
            <div className="flex items-center space-x-3">
              <GraduationCap className="h-7 w-7 text-indigo-200" />
              <h1 className="text-xl md:text-2xl font-bold tracking-tight">Shuvro's Math Club <span className="text-xs bg-indigo-500/50 px-2.5 py-1 rounded-full uppercase ml-2 text-white border border-indigo-400/30">Admin Panel</span></h1>  
            </div>
            <button   
              onClick={handleLogout}  
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-200 flex items-center gap-2 text-sm font-medium shadow"  
            >  
              <LogOut className="h-4 w-4" /> Logout  
            </button>  
          </div>  
        </header>  
          
        <main className="container mx-auto px-4 py-8 flex-grow">  
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">  
            {/* Add Course Section */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 transition-all hover:shadow-md">  
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Add New Course</h2>  
              </div>
              
              <div className="space-y-4">  
                <div>  
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>  
                  <input  
                    type="text"  
                    value={newCourse.title}  
                    onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}  
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"  
                    placeholder="e.g. Calculus Fundamentals"  
                  />  
                </div>  
                
                <div>  
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>  
                  <textarea  
                    value={newCourse.description}  
                    onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}  
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"  
                    placeholder="What will students learn in this course?"  
                    rows={3}  
                  />  
                </div>  
                
                <div className="grid grid-cols-2 gap-4">  
                  <div>  
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Price ($)</label>  
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">$</span>
                      <input  
                        type="number"  
                        value={newCourse.price}  
                        onChange={(e) => setNewCourse({...newCourse, price: e.target.value})}  
                        className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"  
                        placeholder="29.99"  
                        min="0"  
                        step="0.01"  
                      />  
                    </div>
                  </div>  
                  
                  <div>  
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>  
                    <select  
                      value={newCourse.category}  
                      onChange={(e) => setNewCourse({...newCourse, category: e.target.value})}  
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-white"  
                    >  
                      <option value="Algebra">Algebra</option>  
                      <option value="Calculus">Calculus</option>  
                      <option value="Geometry">Geometry</option>  
                      <option value="Statistics">Statistics</option>  
                    </select>  
                  </div>  
                </div>  
                
                <button  
                  onClick={addCourse}  
                  className="w-full bg-indigo-600 text-white py-2.5 px-4 rounded-xl hover:bg-indigo-700 transition duration-200 font-semibold shadow-sm flex items-center justify-center gap-2 mt-2"  
                >  
                  <Plus className="h-4.5 w-4.5" /> Add Course  
                </button>  
              </div>  
            </div>  
            
            {/* Add Note Section */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 transition-all hover:shadow-md">  
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <FileText className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Add New Study Note</h2>  
              </div>
              
              <div className="space-y-4">  
                <div>  
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>  
                  <input  
                    type="text"  
                    value={newNote.title}  
                    onChange={(e) => setNewNote({...newNote, title: e.target.value})}  
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"  
                    placeholder="e.g. Limits & Derivatives Cheat Sheet"  
                  />  
                </div>  
                
                <div>  
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>  
                  <textarea  
                    value={newNote.description}  
                    onChange={(e) => setNewNote({...newNote, description: e.target.value})}  
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"  
                    placeholder="Provide a quick overview of the contents"  
                    rows={3}  
                  />  
                </div>  
                
                <div className="grid grid-cols-2 gap-4">  
                  <div>  
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Price ($)</label>  
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">$</span>
                      <input  
                        type="number"  
                        value={newNote.price}  
                        onChange={(e) => setNewNote({...newNote, price: e.target.value})}  
                        className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"  
                        placeholder="9.99"  
                        min="0"  
                        step="0.01"  
                      />  
                    </div>
                  </div>  
                  
                  <div>  
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>  
                    <select  
                      value={newNote.category}  
                      onChange={(e) => setNewNote({...newNote, category: e.target.value})}  
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-white"  
                    >  
                      <option value="Algebra">Algebra</option>  
                      <option value="Calculus">Calculus</option>  
                      <option value="Geometry">Geometry</option>  
                      <option value="Statistics">Statistics</option>  
                    </select>  
                  </div>  
                </div>  
                
                <button  
                  onClick={addNote}  
                  className="w-full bg-indigo-600 text-white py-2.5 px-4 rounded-xl hover:bg-indigo-700 transition duration-200 font-semibold shadow-sm flex items-center justify-center gap-2 mt-2"  
                >  
                  <Plus className="h-4.5 w-4.5" /> Add Note  
                </button>  
              </div>  
            </div>  
          </div>  
          
          {/* Courses Management */}
          <div className="mt-10 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 overflow-hidden">  
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-950 flex items-center gap-2">
                <BookOpen className="text-indigo-600 h-5 w-5" /> Manage Courses ({courses.length})
              </h2>  
            </div>
            
            <div className="overflow-x-auto">  
              <table className="min-w-full divide-y divide-gray-200">  
                <thead className="bg-gray-50">  
                  <tr>  
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>  
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>  
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>  
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>  
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>  
                  </tr>  
                </thead>  
                <tbody className="bg-white divide-y divide-gray-100">  
                  {courses.map((course) => (  
                    <tr key={`manage-course-${course.id}`} className="hover:bg-gray-50/50 transition">  
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-400">#{course.id}</td>  
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-950">{course.title}</td>  
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                          {course.category}
                        </span>
                      </td>  
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-700">${course.price.toFixed(2)}</td>  
                      <td className="px-6 py-4 whitespace-nowrap text-sm">  
                        <button   
                          onClick={() => setCourses(courses.filter(c => c.id !== course.id))}  
                          className="text-red-500 hover:text-red-700 flex items-center gap-1 font-medium transition"  
                        >  
                          <Trash2 className="h-4 w-4" /> Delete  
                        </button>  
                      </td>  
                    </tr>  
                  ))}  
                </tbody>  
              </table>  
            </div>  
          </div>  
          
          {/* Notes Management */}
          <div className="mt-8 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 overflow-hidden">  
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-950 flex items-center gap-2">
                <FileText className="text-indigo-600 h-5 w-5" /> Manage Study Notes ({notes.length})
              </h2>  
            </div>
            
            <div className="overflow-x-auto">  
              <table className="min-w-full divide-y divide-gray-200">  
                <thead className="bg-gray-50">  
                  <tr>  
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>  
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>  
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>  
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>  
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>  
                  </tr>  
                </thead>  
                <tbody className="bg-white divide-y divide-gray-100">  
                  {notes.map((note) => (  
                    <tr key={`manage-note-${note.id}`} className="hover:bg-gray-50/50 transition">  
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-400">#{note.id}</td>  
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-950">{note.title}</td>  
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                          {note.category}
                        </span>
                      </td>  
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-700">${note.price.toFixed(2)}</td>  
                      <td className="px-6 py-4 whitespace-nowrap text-sm">  
                        <button   
                          onClick={() => setNotes(notes.filter(n => n.id !== note.id))}  
                          className="text-red-500 hover:text-red-700 flex items-center gap-1 font-medium transition"  
                        >  
                          <Trash2 className="h-4 w-4" /> Delete  
                        </button>  
                      </td>  
                    </tr>  
                  ))}  
                </tbody>  
              </table>  
            </div>  
          </div>  
        </main>  
        
        <footer className="bg-gray-900 text-gray-400 py-6 border-t border-gray-800 text-center text-sm">
          <p>© 2026 Shuvro's Math Club • Admin Panel Control System</p>
        </footer>
      </div>  
    );  
  }  
  
  // Render student dashboard  
  return (  
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">  
      <header className="bg-gradient-to-r from-indigo-700 to-indigo-900 text-white shadow-md sticky top-0 z-30">  
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">  
          <div className="flex items-center space-x-3">
            <GraduationCap className="h-8 w-8 text-indigo-300" />
            <span className="text-xl md:text-2xl font-bold tracking-tight">Shuvro's Math Club</span>  
          </div>
          
          <div className="flex items-center space-x-4">  
            <button   
              onClick={() => { setShowCart(!showCart); setCheckoutSuccess(false); }}  
              className="relative bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition duration-200 flex items-center gap-2 text-sm font-semibold border border-white/10"  
            >  
              <ShoppingCart className="h-4.5 w-4.5" /> 
              <span className="hidden sm:inline">Cart</span>
              {cart.length > 0 && (  
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">  
                  {cart.length}  
                </span>  
              )}  
            </button>  
            <button   
              onClick={handleLogout}  
              className="bg-rose-600/90 hover:bg-rose-600 text-white px-4 py-2 rounded-xl transition duration-200 flex items-center gap-2 text-sm font-semibold shadow-md"  
            >  
              <LogOut className="h-4 w-4" /> 
              <span className="hidden sm:inline">Logout</span>
            </button>  
          </div>  
        </div>  
      </header>  
      
      {/* Shopping Cart Drawer / Top Section */}  
      {showCart && (  
        <div className="bg-white shadow-xl border-b border-gray-200 p-6 mx-auto w-full max-w-4xl mt-4 rounded-2xl animate-in fade-in slide-in-from-top-4 duration-300">  
          <div className="flex justify-between items-center mb-5 border-b border-gray-100 pb-3">  
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <ShoppingCart className="text-indigo-600 h-5 w-5" /> Your Shopping Cart
            </h2>  
            <button   
              onClick={() => setShowCart(false)}  
              className="text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 p-1.5 rounded-full transition"  
            >  
              <X className="h-5 w-5" />  
            </button>  
          </div>  
          
          {checkoutSuccess ? (
            <div className="text-center py-8 text-green-600 flex flex-col items-center gap-3">
              <div className="p-3 bg-green-50 rounded-full text-green-500 border border-green-100">
                <Check className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold">Purchase Successful!</h3>
              <p className="text-sm text-gray-500">Your courses and study notes are now ready for learning.</p>
            </div>
          ) : cart.length === 0 ? (  
            <p className="text-gray-500 text-center py-8 flex flex-col items-center gap-2">
              <ShoppingCart className="h-8 w-8 text-gray-300" />
              Your cart is empty. Add math resources below!
            </p>  
          ) : (  
            <>  
              <div className="space-y-3 max-h-64 overflow-y-auto pr-2 divide-y divide-gray-100">  
                {cart.map((item) => (  
                  <div key={`cart-${item.type}-${item.id}`} className="flex justify-between items-center pt-3 first:pt-0">  
                    <div>  
                      <h3 className="font-semibold text-gray-900 text-sm md:text-base">{item.title}</h3>  
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mt-1 bg-indigo-50 text-indigo-700">
                        {item.type === 'course' ? <BookOpen className="h-3 w-3" /> : <FileText className="h-3 w-3" />}
                        {item.type}
                      </span>
                    </div>  
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-gray-800">${item.price.toFixed(2)}</span>
                      <button   
                        onClick={() => removeFromCart(item.id, item.type)}  
                        className="text-rose-500 hover:text-rose-700 font-medium text-xs bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition"  
                      >  
                        Remove  
                      </button>  
                    </div>  
                  </div>  
                ))}  
              </div>  
              
              <div className="mt-5 pt-4 border-t border-gray-100 flex justify-between items-center">  
                <span className="text-lg font-bold text-gray-900 flex items-center gap-1">
                  Total: <span className="text-indigo-600">${cartTotal.toFixed(2)}</span>
                </span>  
                <button 
                  onClick={handleCheckout}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-bold transition duration-200 shadow-md shadow-emerald-100 flex items-center gap-2 text-sm"
                >  
                  <Check className="h-4.5 w-4.5" /> Checkout  
                </button>  
              </div>  
            </>  
          )}  
        </div>  
      )}  
      
      <main className="container mx-auto px-4 py-8 flex-grow max-w-7xl">  
        <div className="mb-10 text-center max-w-3xl mx-auto py-4">  
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
            Welcome to <span className="bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent">Shuvro's Math Club</span>
          </h2>  
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">  
            Explore our curated catalog of comprehensive video courses and top-tier study notes designed by veteran mathematics educators to help you ace your exams and master complex mathematical concepts.
          </p>  
        </div>  
        
        {/* Courses Section */}  
        <section className="mb-14">  
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-gray-200/60">  
            <h2 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">
              <BookOpen className="text-indigo-600 h-6 w-6" /> Math Courses
            </h2>  
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 border border-gray-200 rounded-xl shadow-sm text-sm">  
              <Filter className="h-4 w-4 text-gray-400" />
              <span className="text-gray-500 font-medium">Filter Category:</span>  
              <select 
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                className="font-semibold text-indigo-600 focus:outline-none bg-transparent cursor-pointer"
              >  
                <option value="All Categories">All Categories</option>  
                <option value="Algebra">Algebra</option>  
                <option value="Calculus">Calculus</option>  
                <option value="Geometry">Geometry</option>  
                <option value="Statistics">Statistics</option>  
              </select>  
            </div>  
          </div>  
          
          {filteredCourses.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No courses match this filter.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">  
              {filteredCourses.map((course) => (  
                <div key={`course-${course.id}`} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg hover:border-indigo-100/60 transition-all duration-300 flex flex-col justify-between">  
                  <div className="p-6">  
                    <div className="flex justify-between items-start mb-3 gap-2">  
                      <h3 className="text-xl font-bold text-gray-950 tracking-tight leading-snug">{course.title}</h3>  
                      <span className="bg-indigo-50 text-indigo-700 border border-indigo-100 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0">  
                        {course.category}  
                      </span>  
                    </div>  
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{course.description}</p>  
                  </div>  
                  <div className="px-6 pb-6 pt-2 bg-gray-50/50 border-t border-gray-100 flex justify-between items-center mt-auto">  
                    <span className="text-xl font-extrabold text-indigo-600 flex items-center">
                      <DollarSign className="h-5 w-5 -mr-1" />{course.price.toFixed(2)}
                    </span>  
                    <button   
                      onClick={() => addToCart(course, 'course')}  
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-4 py-2 rounded-xl transition duration-200 shadow-md shadow-indigo-100 flex items-center gap-1.5"  
                    >  
                      <ShoppingCart className="h-4 w-4" /> Add to Cart  
                    </button>  
                  </div>  
                </div>  
              ))}  
            </div>  
          )}
        </section>  
        
        {/* Notes Section */}  
        <section className="mb-8">  
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-gray-200/60">  
            <h2 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">
              <FileText className="text-indigo-600 h-6 w-6" /> Study Notes
            </h2>  
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 border border-gray-200 rounded-xl shadow-sm text-sm">  
              <Filter className="h-4 w-4 text-gray-400" />
              <span className="text-gray-500 font-medium">Filter Category:</span>  
              <select 
                value={noteFilter}
                onChange={(e) => setNoteFilter(e.target.value)}
                className="font-semibold text-indigo-600 focus:outline-none bg-transparent cursor-pointer"
              >  
                <option value="All Categories">All Categories</option>  
                <option value="Algebra">Algebra</option>  
                <option value="Calculus">Calculus</option>  
                <option value="Geometry">Geometry</option>  
                <option value="Statistics">Statistics</option>  
              </select>  
            </div>  
          </div>  
          
          {filteredNotes.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No notes match this filter.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">  
              {filteredNotes.map((note) => (  
                <div key={`note-${note.id}`} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg hover:border-blue-100/60 transition-all duration-300 flex flex-col justify-between">  
                  <div className="p-6">  
                    <div className="flex justify-between items-start mb-3 gap-2">  
                      <h3 className="text-xl font-bold text-gray-950 tracking-tight leading-snug">{note.title}</h3>  
                      <span className="bg-blue-50 text-blue-700 border border-blue-100 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0">  
                        {note.category}  
                      </span>  
                    </div>  
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{note.description}</p>  
                  </div>  
                  <div className="px-6 pb-6 pt-2 bg-gray-50/50 border-t border-gray-100 flex justify-between items-center mt-auto">  
                    <span className="text-xl font-extrabold text-blue-600 flex items-center">
                      <DollarSign className="h-5 w-5 -mr-1" />{note.price.toFixed(2)}
                    </span>  
                    <button   
                      onClick={() => addToCart(note, 'note')}  
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-4 py-2 rounded-xl transition duration-200 shadow-md shadow-indigo-100 flex items-center gap-1.5"  
                    >  
                      <ShoppingCart className="h-4 w-4" /> Add to Cart  
                    </button>  
                  </div>  
                </div>  
              ))}  
            </div>  
          )}
        </section>  
      </main>  
        
      <footer className="bg-gray-950 text-white py-12 border-t border-indigo-950/20">  
        <div className="container mx-auto px-4 max-w-5xl text-center">  
          <div className="flex justify-center items-center gap-2 mb-4">
            <GraduationCap className="h-6 w-6 text-indigo-400" />
            <span className="font-extrabold text-lg tracking-wider uppercase text-gray-100">Shuvro's Math Club</span>
          </div>
          <p className="text-gray-400 text-sm mb-4">© 2026 Shuvro's Math Club. All rights reserved.</p>  
          <p className="text-indigo-300 text-sm font-medium">  
            Contact us: <a href="mailto:info@shuvromathclub.com" className="underline hover:text-indigo-200 transition">info@shuvromathclub.com</a>  
          </p>  
        </div>  
      </footer>  
    </div>  
  );  
};  
  
export default MathClubWebsite;
