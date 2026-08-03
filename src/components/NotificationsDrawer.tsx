import React from 'react';
import { 
  X, 
  Bell, 
  Bookmark, 
  Tag, 
  MessageSquare, 
  CheckCircle2, 
  ShieldCheck, 
  CheckCheck
} from 'lucide-react';
import { NotificationItem } from '../types';

interface NotificationsDrawerProps {
  notifications: NotificationItem[];
  onMarkAllAsRead: () => void;
  onSelectNotificationListing: (listingId: string) => void;
  onClose: () => void;
}

const NOTIF_ICONS: Record<string, React.ReactNode> = {
  saved_search: <Bookmark className="w-4 h-4 text-amber-500" />,
  price_drop: <Tag className="w-4 h-4 text-emerald-500" />,
  message: <MessageSquare className="w-4 h-4 text-sky-500" />,
  order_status: <CheckCircle2 className="w-4 h-4 text-indigo-500" />,
  verification: <ShieldCheck className="w-4 h-4 text-emerald-500" />,
};

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  notifications,
  onMarkAllAsRead,
  onSelectNotificationListing,
  onClose,
}) => {
  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col">
      
      {/* Drawer Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/80">
        <div className="flex items-center space-x-2">
          <Bell className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h2 className="font-bold text-sm text-slate-900 dark:text-white">Push Notification Activity</h2>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onMarkAllAsRead}
            className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline flex items-center space-x-1"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Mark all read</span>
          </button>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Drawer Content */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80 p-2">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">
            No push notifications yet.
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => notif.listingId && onSelectNotificationListing(notif.listingId)}
              className={`p-3.5 rounded-xl transition-all cursor-pointer ${
                notif.isRead
                  ? 'bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  : 'bg-emerald-50/70 dark:bg-emerald-950/40 border-l-4 border-emerald-500'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-white dark:bg-slate-800 shadow-xs shrink-0">
                  {NOTIF_ICONS[notif.type] || <Bell className="w-4 h-4 text-emerald-500" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs text-slate-900 dark:text-white truncate">
                      {notif.title}
                    </span>
                    <span className="text-[10px] text-slate-400 shrink-0">{notif.timestamp}</span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
