const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const upload = require('../middlewares/uploadMiddleware'); // for profile pic
const { protect, isAdmin } = require('../middlewares/authMiddleware'); // optional

router.post('/create-user', userController.createUser);
router.get('/read-user', userController.readUser);
router.put('/update-user', userController.updateUser);
router.delete('/delete-user', userController.deleteUser);
router.get('/all-users', userController.getAllUsers);
router.get('/user/:id', userController.getUserById);
router.post('/login', userController.loginUser);
router.post('/logout', userController.logoutUser);
router.put('/change-password', protect, userController.changePassword);
router.put('/update-profile', protect, userController.updateProfile);
router.put('/make-admin/:id', protect, isAdmin, userController.makeAdmin);
router.put('/remove-admin/:id', protect, isAdmin, userController.removeAdmin);
router.get('/search', userController.searchUsers);
router.get('/filter', userController.filterUsers);
router.patch('/block-user/:id', protect, isAdmin, userController.blockUser);
router.patch('/unblock-user/:id', protect, isAdmin, userController.unblockUser);
router.post('/verify-email', userController.verifyEmail);
router.post('/resend-verification', userController.resendVerification);
router.post('/upload-profile-picture', protect, upload.single('profile'), userController.uploadProfilePicture);
router.delete('/delete-account', protect, userController.deleteAccount);

module.exports = router;
