import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import MyContainer from "../components/MyContainer";
import { CgProfile } from "react-icons/cg";
import { MdOutgoingMail } from "react-icons/md";
import { MdEditCalendar } from "react-icons/md";


const Profile = () => {
  const { user, updateProfileFunc } = useContext(AuthContext);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");

  useEffect(() => {
    if (user) {
      setName(user.displayName || "");
      setPhotoURL(user.photoURL || user.providerData?.[0]?.photoURL || "");
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateProfileFunc(name, photoURL);
      setShowForm(false);
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  return (
    <MyContainer className="pb-16">
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 max-w-2xl w-full">
          {/* Profile Header */}
          <div className="text-center mb-8">
            <div className="relative inline-block">
              <img
                src={user?.photoURL || user?.providerData?.[0]?.photoURL || "https://via.placeholder.com/150"}
                alt={user?.displayName}
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-purple-500 shadow-lg object-cover"
                onError={(e) => e.target.src = "https://via.placeholder.com/150"}
              />
              <div className="absolute bottom-4 right-0 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              My Profile
            </h1>
            <p className="text-gray-600">Manage your account information</p>
          </div>

          {/* Profile Info Cards */}
          <div className="space-y-4 mb-8">
            {/* Name Card */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CgProfile size={30} />

                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 font-semibold mb-1">
                    Full Name
                  </p>
                  <p className="text-lg text-gray-800 font-bold">
                    {user?.displayName || "Not provided"}
                  </p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg p-6 border border-blue-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <MdOutgoingMail size={30} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 font-semibold mb-1">
                    Email Address
                  </p>
                  <p className="text-lg text-gray-800 font-bold break-all">
                    {user?.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Account Created */}
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-6 border border-orange-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <MdEditCalendar size={30} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 font-semibold mb-1">
                    Account Created
                  </p>
                  <p className="text-lg text-gray-800 font-bold">
                    {user?.metadata?.creationTime
                      ? new Date(
                        user.metadata.creationTime
                      ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                      : "Unknown"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Update Form */}
          {showForm && (
            <form onSubmit={handleUpdate} className="mb-8 p-6 bg-gray-50 rounded-lg">
              <h3 className="text-xl text-black font-semibold mb-4">Update Profile</h3>
              <div className="mb-4 border-1 bg-[#fcf3fa] border-amber-300 p-2 rounded">
                <label className="block text-sm text-black font-medium mb-2">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-black p-2 border border-gray-400 rounded"
                  required
                />
              </div>
              <div className="mb-4 border-1 bg-[#f0fcfb] border-amber-300 p-2 rounded">
                <label className="bloc text-black text-sm font-medium mb-2">Image URL</label>
                <input
                  type="url"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  className="w-full p-2 text-black border border-gray-400 rounded"
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="bg-purple-500 text-white px-4 py-2 rounded">
                  Update
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="bg-gray-500 text-white px-4 py-2 rounded">
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold text-center hover:from-purple-600 hover:to-pink-600 transition shadow-md hover:shadow-lg"
            >
              {showForm ? "Cancel Update" : "Update Profile"}
            </button>
          </div>
        </div>
      </div>
    </MyContainer>
  );
};

export default Profile;
