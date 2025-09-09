import { Construction, Calendar, MapPin, Settings } from "lucide-react";

export function UnderMaintainance() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="relative">
          <Construction className="w-24 h-24 mx-auto text-slate-600 mb-6" />
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-400 rounded-full animate-pulse" />
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-slate-900 text-balance">
            Venue Booking System
          </h1>
          <p className="text-xl text-slate-600 text-balance">
            We&apos;re building something amazing for you
          </p>
          <div className="w-24 h-1 bg-slate-300 mx-auto rounded-full" />
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">
            Coming Soon
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="flex items-start space-x-3">
              <MapPin className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-slate-900">Venue Management</h3>
                <p className="text-sm text-slate-600">
                  Browse and book amazing venues
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Calendar className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-slate-900">Easy Booking</h3>
                <p className="text-sm text-slate-600">
                  Simple and intuitive booking process
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Settings className="w-6 h-6 text-purple-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-slate-900">Admin Dashboard</h3>
                <p className="text-sm text-slate-600">
                  Powerful management tools
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-slate-500 text-sm">
          <p>
            Our development team is working hard to bring you the best
            experience.
          </p>
          <p className="mt-2">
            Expected launch:{" "}
            <span className="font-medium text-slate-700">Coming Soon</span>
          </p>
        </div>
      </div>
    </div>
  );
}
