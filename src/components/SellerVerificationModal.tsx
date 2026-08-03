import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  CheckCircle2, 
  UploadCloud, 
  Camera, 
  Lock, 
  User, 
  Award, 
  Phone
} from 'lucide-react';
import { UserProfile } from '../types';

interface SellerVerificationModalProps {
  user: UserProfile;
  onClose: () => void;
  onUpdateVerification: (updatedUser: UserProfile) => void;
}

export const SellerVerificationModal: React.FC<SellerVerificationModalProps> = ({
  user,
  onClose,
  onUpdateVerification,
}) => {
  const [docType, setDocType] = useState<'national_id' | 'passport' | 'drivers_license'>('national_id');
  const [uploadedDoc, setUploadedDoc] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSimulateUpload = () => {
    setUploadedDoc('https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80');
  };

  const handleVerifyNow = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onUpdateVerification({
        ...user,
        isVerified: true,
        verificationStatus: 'verified',
        verificationDocType: docType,
      });
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <h2 className="font-bold text-sm text-slate-900 dark:text-white">Seller Profile & ID Verification</h2>
          </div>

          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 text-xs">
          
          {/* Current User Card */}
          <div className="flex items-center space-x-4 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-14 h-14 rounded-full object-cover ring-2 ring-emerald-500"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                <span>{user.name}</span>
                {user.isVerified && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
              </div>
              <p className="text-slate-500 dark:text-slate-400 mt-0.5">{user.email} • {user.phone}</p>
              <div className="mt-1 flex items-center space-x-2">
                <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-extrabold text-[10px] px-2 py-0.5 rounded uppercase">
                  {user.isVerified ? 'Verified Trader Badge' : 'Unverified'}
                </span>
                <span className="text-[10px] text-slate-400">Joined {user.joinedDate}</span>
              </div>
            </div>
          </div>

          {/* Verification Benefits */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
              Why Verify Your Trader Identity?
            </h3>
            <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Earn the green "Verified Seller" badge on all classified listings.</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Gain 3.5x higher buyer inquiries and higher conversion rates.</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Access Stripe multi-currency payout escalation and instant escrow release.</span>
              </li>
            </ul>
          </div>

          {/* Identity Document Upload Form */}
          {!user.isVerified && (
            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white text-xs">Upload Government Issued Document</h3>

              <div className="grid grid-cols-3 gap-2">
                {(['national_id', 'passport', 'drivers_license'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setDocType(type)}
                    className={`p-2 rounded-xl border font-bold capitalize text-center ${
                      docType === type
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {type.replace('_', ' ')}
                  </button>
                ))}
              </div>

              {/* Upload Box Simulation */}
              <div
                onClick={handleSimulateUpload}
                className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-500 rounded-xl p-6 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-800/30"
              >
                {uploadedDoc ? (
                  <div className="flex items-center justify-center space-x-2 text-emerald-600 dark:text-emerald-400 font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Identity Document Staged ({docType.toUpperCase()})</span>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <UploadCloud className="w-8 h-8 text-slate-400 mx-auto" />
                    <div className="font-bold text-slate-700 dark:text-slate-200">
                      Click to upload front & back of document
                    </div>
                    <div className="text-[10px] text-slate-400">PNG, JPG, PDF up to 10MB</div>
                  </div>
                )}
              </div>

              <button
                onClick={handleVerifyNow}
                disabled={isVerifying || !uploadedDoc}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-40"
              >
                {isVerifying ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Verifying AI Biometrics & ZIMRA Records...</span>
                  </div>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Submit Verification Request</span>
                  </>
                )}
              </button>
            </div>
          )}

          {user.isVerified && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl text-center space-y-1">
              <Award className="w-8 h-8 text-emerald-500 mx-auto" />
              <div className="font-bold text-emerald-800 dark:text-emerald-300 text-sm">Account Fully Verified</div>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                Your National ID has been validated. Your postings now carry real-time buyer trust badges.
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
