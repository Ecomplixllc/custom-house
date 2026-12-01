/* global PitchPrintClient, globalThis */

/* customhouse-dashboard-english-fallback:start */
const DASHBOARD_ENGLISH_FALLBACK = {
  "creator_dashboard_extended.account_accepted_ba330e": "Accepted",
  "creator_dashboard_extended.account_account_5bd500": "Account",
  "creator_dashboard_extended.account_account_actions_54b451": "Account actions",
  "creator_dashboard_extended.account_approved_creator_30d25f": "Approved Creator",
  "creator_dashboard_extended.account_change_photo_eadcc5": "Change photo",
  "creator_dashboard_extended.account_city_5cdee3": "City",
  "creator_dashboard_extended.account_collection_banner_63d2f2": "Collection Banner",
  "creator_dashboard_extended.account_collection_banner_preview_4bfe93": "Collection banner preview",
  "creator_dashboard_extended.account_country_0e209b": "Country",
  "creator_dashboard_extended.account_creator_account_could_not_be_deactivated_df061e": "Creator account could not be deactivated.",
  "creator_dashboard_extended.account_creator_account_danger_zone_2537c6": "Creator account danger zone",
  "creator_dashboard_extended.account_creator_c48ab2": "Creator",
  "creator_dashboard_extended.account_creator_collection_8de655": "Creator collection",
  "creator_dashboard_extended.account_deactivate_creator_profile_ed08c8": "Deactivate creator profile",
  "creator_dashboard_extended.account_deactivate_profile_04ee41": "Deactivate profile",
  "creator_dashboard_extended.account_description_fc2113": "Description",
  "creator_dashboard_extended.account_edit_creator_profile_9ee4f2": "Edit creator profile",
  "creator_dashboard_extended.account_edit_profile_125226": "Edit profile",
  "creator_dashboard_extended.account_email_d0fd46": "Email",
  "creator_dashboard_extended.account_explore_your_creator_collection_104e72": "Explore your creator collection",
  "creator_dashboard_extended.account_hide_your_public_creator_presence_and_pause_creator_bb02ea": "Hide your public Creator presence and pause Creator participation. Your Shopify customer account, orders, earnings, payouts, and audit history are preserved.",
  "creator_dashboard_extended.account_learn_more_about_your_profile_0aaf51": "Learn more about your profile",
  "creator_dashboard_extended.account_legal_name_3ffdc9": "Legal Name",
  "creator_dashboard_extended.account_manage_your_profile_and_collection_e5429e": "Manage your profile and collection",
  "creator_dashboard_extended.account_needs_changes_9a95fc": "Needs Changes",
  "creator_dashboard_extended.account_not_accepted_e745ef": "Not accepted",
  "creator_dashboard_extended.account_not_provided_0f9d44": "Not provided",
  "creator_dashboard_extended.account_pending_review_887099": "Pending Review",
  "creator_dashboard_extended.account_profile_details_could_not_be_updated_please_check_aa474d": "Profile details could not be updated. Please check the fields and try again.",
  "creator_dashboard_extended.account_profile_details_updated_77a507": "Profile details updated.",
  "creator_dashboard_extended.account_remove_photo_d2fd57": "Remove photo",
  "creator_dashboard_extended.account_sensitive_account_action_3c2c17": "Sensitive account action",
  "creator_dashboard_extended.account_toggle_account_actions_267668": "Toggle account actions",
  "creator_dashboard_extended.account_toggle_account_details_fa942b": "Toggle account details",
  "creator_dashboard_extended.account_update_account_2a4f48": "Update account",
  "creator_dashboard_extended.account_update_your_account_details_0da434": "Update your account details",
  "creator_dashboard_extended.account_updating_140a14": "Updating...",
  "creator_dashboard_extended.account_upload_banner_7befee": "Upload banner",
  "creator_dashboard_extended.account_upload_or_change_profile_picture_b2d0ae": "Upload or change profile picture",
  "creator_dashboard_extended.account_upload_selected_photo_38e487": "Upload selected photo",
  "creator_dashboard_extended.account_use_the_standard_initials_placeholder_b1649b": "Use the standard initials placeholder",
  "creator_dashboard_extended.account_value_designs_e9f3ff": "{dynamic} Designs",
  "creator_dashboard_extended.account_value_profile_picture_d71564": "{dynamic} profile picture",
  "creator_dashboard_extended.account_view_collection_f8dc14": "View collection",
  "creator_dashboard_extended.account_we_make_sure_all_information_is_accurate_and_1498e5": "We make sure all information is accurate and up to date.",
  "creator_dashboard_extended.account_your_information_is_visible_on_your_creator_profile_ff036e": "Your information is visible on your creator profile and collection.",
  "creator_dashboard_extended.base_products_and_submission_base_product_ba0721": "Base product",
  "creator_dashboard_extended.base_products_and_submission_choose_one_method_2b42bc": "Choose one method",
  "creator_dashboard_extended.base_products_and_submission_creator_product_could_not_be_submitted_4d9746": "Creator Product could not be submitted.",
  "creator_dashboard_extended.base_products_and_submission_design_submitted_for_review_5fb815": "Design submitted for review",
  "creator_dashboard_extended.base_products_and_submission_no_eligible_base_products_are_configured_yet_75c864": "No eligible base products are configured yet.",
  "creator_dashboard_extended.base_products_and_submission_no_printing_methods_are_currently_available_for_this_04e61f": "No printing methods are currently available for this product.",
  "creator_dashboard_extended.base_products_and_submission_please_check_your_design_details_and_try_again_68cf58": "Please check your design details and try again.",
  "creator_dashboard_extended.base_products_and_submission_please_select_a_printing_method_before_you_start_456ea7": "Please select a printing method before you start.",
  "creator_dashboard_extended.base_products_and_submission_printing_method_fa601d": "Printing Method",
  "creator_dashboard_extended.base_products_and_submission_product_image_127aef": "Product image",
  "creator_dashboard_extended.base_products_and_submission_start_design_d1dfc8": "Start Design",
  "creator_dashboard_extended.base_products_and_submission_submission_could_not_be_completed_b54195": "Submission could not be completed",
  "creator_dashboard_extended.base_products_and_submission_submitted_for_review_5a61d4": "Submitted for review.",
  "creator_dashboard_extended.base_products_and_submission_try_again_4cb3c9": "Try Again",
  "creator_dashboard_extended.base_products_and_submission_view_my_products_bdbdc9": "View My Products",
  "creator_dashboard_extended.base_products_and_submission_your_design_is_now_in_my_products_with_364539": "Your design is now in My Products with a pending review status.",
  "creator_dashboard_extended.dashboard_overview_action_42f217": "Action",
  "creator_dashboard_extended.dashboard_overview_all_time_c35bbf": "All time",
  "creator_dashboard_extended.dashboard_overview_commission_earnings_2d412c": "Commission earnings",
  "creator_dashboard_extended.dashboard_overview_commission_earnings_by_date_79ac8a": "Commission earnings by date",
  "creator_dashboard_extended.dashboard_overview_copy_link_34bb1c": "Copy Link",
  "creator_dashboard_extended.dashboard_overview_earnings_overview_fa334b": "Earnings Overview",
  "creator_dashboard_extended.dashboard_overview_invite_creators_and_earn_a_2_referral_bonus_a2b2a0": "Invite creators and earn a 2% referral bonus",
  "creator_dashboard_extended.dashboard_overview_live_3ff959": "Live",
  "creator_dashboard_extended.dashboard_overview_not_configured_a0e419": "Not configured",
  "creator_dashboard_extended.dashboard_overview_paid_creator_product_sales_after_line_discounts_and_958891": "Paid creator-product sales after line discounts and refunds.",
  "creator_dashboard_extended.dashboard_overview_product_design_57bf7c": "Product / Design",
  "creator_dashboard_extended.dashboard_overview_published_products_69177f": "Published Products",
  "creator_dashboard_extended.dashboard_overview_recent_activity_34f0c1": "Recent Activity",
  "creator_dashboard_extended.dashboard_overview_recent_activity_43c931": "Recent activity",
  "creator_dashboard_extended.dashboard_overview_referral_code_1c6bcb": "Referral Code:",
  "creator_dashboard_extended.dashboard_overview_share_your_referral_link_and_earn_2_of_141c4c": "Share your referral link and earn 2% of eligible referred creator earnings.",
  "creator_dashboard_extended.dashboard_overview_status_482654": "Status",
  "creator_dashboard_extended.dashboard_overview_this_is_the_number_of_approved_creator_products_f2ba2c": "This is the number of approved creator products currently recorded as published.",
  "creator_dashboard_extended.dashboard_overview_this_month_ae3be3": "This Month",
  "creator_dashboard_extended.dashboard_overview_total_earnings_aa74e2": "Total Earnings",
  "creator_dashboard_extended.dashboard_overview_total_orders_d82212": "Total Orders",
  "creator_dashboard_extended.dashboard_overview_total_sales_02dc42": "Total Sales",
  "creator_dashboard_extended.dashboard_overview_unique_paid_orders_containing_creator_attributed_products_a3e653": "Unique paid orders containing creator-attributed products.",
  "creator_dashboard_extended.dashboard_overview_view_all_53d06c": "View All",
  "creator_dashboard_extended.dashboard_overview_vs_last_month_eb7df8": "vs last month",
  "creator_dashboard_extended.dashboard_rendering_and_uploads_profile_photo_could_not_be_removed_please_try_eb4166": "Profile photo could not be removed. Please try again.",
  "creator_dashboard_extended.dashboard_rendering_and_uploads_profile_picture_could_not_be_uploaded_use_a_4d282a": "Profile picture could not be uploaded. Use a JPG, PNG, or WebP under 5 MB.",
  "creator_dashboard_extended.dashboard_rendering_and_uploads_profile_picture_uploaded_it_may_take_a_moment_942013": "Profile picture uploaded. It may take a moment to finish processing in Shopify.",
  "creator_dashboard_extended.dashboard_rendering_and_uploads_profile_picture_uploaded_successfully_7e721b": "Profile picture uploaded successfully.",
  "creator_dashboard_extended.dashboard_rendering_and_uploads_value_creator_dashboard_overview_fef17c": "{dynamic} creator dashboard overview",
  "creator_dashboard_extended.dashboard_states_and_errors_base_products_request_failed_c04397": "Base products request failed",
  "creator_dashboard_extended.dashboard_states_and_errors_collection_banner_could_not_be_removed_1b7eba": "Collection banner could not be removed.",
  "creator_dashboard_extended.dashboard_states_and_errors_collection_banner_could_not_be_saved_5e7027": "Collection banner could not be saved.",
  "creator_dashboard_extended.dashboard_states_and_errors_creator_content_settings_could_not_be_saved_eeb17b": "Creator Content settings could not be saved.",
  "creator_dashboard_extended.dashboard_states_and_errors_creator_identity_could_not_be_loaded_40165c": "Creator identity could not be loaded",
  "creator_dashboard_extended.dashboard_states_and_errors_creator_product_could_not_be_loaded_3cd35e": "Creator Product could not be loaded.",
  "creator_dashboard_extended.dashboard_states_and_errors_creator_product_could_not_be_submitted_2e247d": "Creator Product could not be submitted",
  "creator_dashboard_extended.dashboard_states_and_errors_creator_product_draft_could_not_be_created_16f4d3": "Creator Product draft could not be created",
  "creator_dashboard_extended.dashboard_states_and_errors_creator_product_is_missing_from_the_final_submission_7770c0": "Creator Product is missing from the final submission.",
  "creator_dashboard_extended.dashboard_states_and_errors_creator_product_submission_did_not_reach_pending_review_043e05": "Creator Product submission did not reach pending review.",
  "creator_dashboard_extended.dashboard_states_and_errors_creator_products_request_failed_1cf28e": "Creator products request failed",
  "creator_dashboard_extended.dashboard_states_and_errors_dashboard_request_failed_244e28": "Dashboard request failed",
  "creator_dashboard_extended.dashboard_states_and_errors_design_action_could_not_be_completed_81ebd7": "Design action could not be completed.",
  "creator_dashboard_extended.dashboard_states_and_errors_design_details_could_not_be_updated_b15464": "Design details could not be updated.",
  "creator_dashboard_extended.dashboard_states_and_errors_design_draft_could_not_be_saved_357ba6": "Design draft could not be saved",
  "creator_dashboard_extended.dashboard_states_and_errors_pitchprint_did_not_return_a_saved_project_for_f1468b": "PitchPrint did not return a saved project for submission.",
  "creator_dashboard_extended.dashboard_states_and_errors_pitchprint_project_could_not_be_saved_9a2770": "PitchPrint project could not be saved",
  "creator_dashboard_extended.dashboard_states_and_errors_pitchprint_saved_a_different_creator_product_6a236c": "PitchPrint saved a different Creator Product.",
  "creator_dashboard_extended.dashboard_states_and_errors_profile_photo_removed_7b3031": "Profile photo removed.",
  "creator_dashboard_extended.dashboard_states_and_errors_profile_update_failed_f75072": "Profile update failed",
  "creator_dashboard_extended.dashboard_states_and_errors_profile_upload_failed_5c6ab7": "Profile upload failed",
  "creator_dashboard_extended.dashboard_states_and_errors_removing_photo_8e5b8a": "Removing photo...",
  "creator_dashboard_extended.dashboard_states_and_errors_secure_1c93cc": "; Secure",
  "creator_dashboard_extended.dashboard_states_and_errors_the_latest_pitchprint_project_was_not_persisted_for_d78fb7": "The latest PitchPrint project was not persisted for this Creator Product.",
  "creator_dashboard_extended.dashboard_states_and_errors_unable_to_request_payout_653960": "Unable to request payout.",
  "creator_dashboard_extended.dashboard_states_and_errors_unable_to_save_payout_method_745deb": "Unable to save payout method.",
  "creator_dashboard_extended.design_actions_cancel_2493f8": "Cancel",
  "creator_dashboard_extended.design_actions_close_confirmation_ba880d": "Close confirmation",
  "creator_dashboard_extended.design_actions_delete_design_6420fd": "Delete Design",
  "creator_dashboard_extended.design_actions_delete_design_83b58b": "Delete design?",
  "creator_dashboard_extended.design_actions_design_action_464aad": "Design Action",
  "creator_dashboard_extended.design_actions_design_will_be_permanently_deleted_8501c3": "Design will be permanently deleted",
  "creator_dashboard_extended.design_actions_pending_review_will_be_canceled_b7550c": "Pending review will be canceled",
  "creator_dashboard_extended.design_actions_the_design_will_be_moved_back_to_draft_f6a1eb": "The design will be moved back to Draft, and you can edit it anytime.",
  "creator_dashboard_extended.design_actions_this_action_cannot_be_undone_680bcd": "This action cannot be undone.",
  "creator_dashboard_extended.design_actions_this_action_cannot_be_undone_and_the_design_c86e40": "This action cannot be undone, and the design cannot be recovered.",
  "creator_dashboard_extended.design_details_add_a_tag_092928": "Add a tag",
  "creator_dashboard_extended.design_details_add_tag_c25edf": "Add tag",
  "creator_dashboard_extended.design_details_add_up_to_5_tags_that_help_customers_b9d107": "Add up to 5 tags that help customers discover this design.",
  "creator_dashboard_extended.design_details_and_actions_action_could_not_be_completed_4d3c31": "Action could not be completed.",
  "creator_dashboard_extended.design_details_and_actions_archive_design_e7f274": "Archive Design",
  "creator_dashboard_extended.design_details_and_actions_archive_value_3bdda0": "Archive \"{dynamic}\"?",
  "creator_dashboard_extended.design_details_and_actions_archiving_3ce711": "Archiving...",
  "creator_dashboard_extended.design_details_and_actions_confirm_5dfa9d": "Confirm",
  "creator_dashboard_extended.design_details_and_actions_continue_58c12b": "Continue?",
  "creator_dashboard_extended.design_details_and_actions_deleting_083727": "Deleting...",
  "creator_dashboard_extended.design_details_and_actions_design_archived_c74db4": "Design archived.",
  "creator_dashboard_extended.design_details_and_actions_design_deleted_ad74da": "Design deleted.",
  "creator_dashboard_extended.design_details_and_actions_design_details_updated_210e91": "Design details updated.",
  "creator_dashboard_extended.design_details_and_actions_design_restored_to_draft_897476": "Design restored to draft.",
  "creator_dashboard_extended.design_details_and_actions_design_returned_to_draft_87d092": "Design returned to draft.",
  "creator_dashboard_extended.design_details_and_actions_design_updated_3b6ba4": "Design updated.",
  "creator_dashboard_extended.design_details_and_actions_enter_a_tag_first_64da8c": "Enter a tag first.",
  "creator_dashboard_extended.design_details_and_actions_it_will_be_removed_from_your_public_collection_817552": "It will be removed from your public collection and unavailable for new purchases. Existing orders and earnings are preserved.",
  "creator_dashboard_extended.design_details_and_actions_please_confirm_this_action_e83805": "Please confirm this action.",
  "creator_dashboard_extended.design_details_and_actions_remove_value_a1d41c": "Remove {dynamic}",
  "creator_dashboard_extended.design_details_and_actions_restore_design_1cd070": "Restore Design",
  "creator_dashboard_extended.design_details_and_actions_restore_to_draft_f2eddc": "Restore to Draft",
  "creator_dashboard_extended.design_details_and_actions_restore_value_2a95a5": "Restore \"{dynamic}\"?",
  "creator_dashboard_extended.design_details_and_actions_that_tag_is_already_added_eae2df": "That tag is already added.",
  "creator_dashboard_extended.design_details_and_actions_this_will_cancel_the_pending_review_and_return_fd3cca": "This will cancel the pending review and return the design to Draft.",
  "creator_dashboard_extended.design_details_and_actions_this_will_return_the_archived_design_to_draft_eec14d": "This will return the archived design to Draft. It will not be republished automatically.",
  "creator_dashboard_extended.design_details_and_actions_updated_50769a": "Updated",
  "creator_dashboard_extended.design_details_and_actions_use_a_safe_tag_with_30_characters_or_1e5e5a": "Use a safe tag with 30 characters or fewer.",
  "creator_dashboard_extended.design_details_and_actions_use_at_least_2_characters_a347ee": "Use at least 2 characters.",
  "creator_dashboard_extended.design_details_and_actions_value_5_tags_a1409c": "{dynamic} / 5 tags",
  "creator_dashboard_extended.design_details_and_actions_value_will_be_permanently_deleted_this_cannot_be_a9098d": "\"{dynamic}\" will be permanently deleted. This cannot be undone.",
  "creator_dashboard_extended.design_details_and_actions_withdraw_design_6849c6": "Withdraw Design",
  "creator_dashboard_extended.design_details_and_actions_withdraw_to_draft_ef711c": "Withdraw to Draft",
  "creator_dashboard_extended.design_details_and_actions_withdraw_value_07748e": "Withdraw \"{dynamic}\"?",
  "creator_dashboard_extended.design_details_and_actions_withdrawing_f8dc2d": "Withdrawing...",
  "creator_dashboard_extended.design_details_and_actions_you_can_add_up_to_5_tags_db7e83": "You can add up to 5 tags.",
  "creator_dashboard_extended.design_details_close_design_details_fd7db6": "Close design details",
  "creator_dashboard_extended.design_details_design_title_8264f3": "Design title",
  "creator_dashboard_extended.design_details_details_are_locked_while_this_design_is_under_cc361e": "Details are locked while this design is under review.",
  "creator_dashboard_extended.design_details_discard_f727e2": "Discard",
  "creator_dashboard_extended.design_details_discard_unsaved_changes_d09392": "Discard unsaved changes?",
  "creator_dashboard_extended.design_details_edit_design_details_ac678a": "Edit Design Details",
  "creator_dashboard_extended.design_details_edit_design_details_b6d006": "Edit design details",
  "creator_dashboard_extended.design_details_keep_editing_a3ede5": "Keep Editing",
  "creator_dashboard_extended.design_details_save_changes_9aff1d": "Save Changes",
  "creator_dashboard_extended.design_details_tags_cf6d77": "Tags",
  "creator_dashboard_extended.design_details_update_how_your_design_appears_in_your_collection_58a12c": "Update how your design appears in your collection.",
  "creator_dashboard_extended.design_review_add_up_to_5_tags_that_describe_your_e52e40": "Add up to 5 tags that describe your design.",
  "creator_dashboard_extended.design_review_changes_saved_7a4799": "Changes saved",
  "creator_dashboard_extended.design_review_choose_one_color_and_confirm_copyright_5cd91f": "Choose one color and confirm copyright.",
  "creator_dashboard_extended.design_review_client_constructor_error_pitchprint_client_constructor_is_unavailable_0a9abb": "CLIENT_CONSTRUCTOR_ERROR: PitchPrint client constructor is unavailable.",
  "creator_dashboard_extended.design_review_close_review_modal_6afdc0": "Close review modal",
  "creator_dashboard_extended.design_review_continue_editing_1ca4ba": "Continue Editing",
  "creator_dashboard_extended.design_review_creator_content_c40b84": "Creator Content",
  "creator_dashboard_extended.design_review_creator_design_3a4932": "Creator Design",
  "creator_dashboard_extended.design_review_creator_product_e9b688": "Creator product",
  "creator_dashboard_extended.design_review_creator_product_review_could_not_be_opened_5d5bbf": "Creator Product review could not be opened.",
  "creator_dashboard_extended.design_review_creator_setup_6a7dd4": "Creator setup",
  "creator_dashboard_extended.design_review_design_and_creator_content_settings_saved_as_draft_6f0e22": "Design and Creator Content settings saved as draft.",
  "creator_dashboard_extended.design_review_design_could_not_be_submitted_for_review_575ea1": "Design could not be submitted for review.",
  "creator_dashboard_extended.design_review_design_draft_could_not_be_saved_712379": "Design draft could not be saved.",
  "creator_dashboard_extended.design_review_design_saved_57751b": "Design saved",
  "creator_dashboard_extended.design_review_design_saved_confirm_creator_content_settings_then_submit_9208d6": "Design saved. Confirm Creator Content settings, then submit your design.",
  "creator_dashboard_extended.design_review_draft_could_not_be_saved_the_editor_remains_8eaefb": "Draft could not be saved. The editor remains open.",
  "creator_dashboard_extended.design_review_draft_created_3807dd": "Draft created.",
  "creator_dashboard_extended.design_review_draft_saving_failed_6b54cf": "Draft saving failed.",
  "creator_dashboard_extended.design_review_just_now_647dcc": "Just now",
  "creator_dashboard_extended.design_review_keep_as_draft_732a0e": "Keep as Draft",
  "creator_dashboard_extended.design_review_last_saved_758ae8": "Last saved",
  "creator_dashboard_extended.design_review_pitchprint_client_script_is_not_configured_bfcbf0": "PitchPrint client script is not configured.",
  "creator_dashboard_extended.design_review_pitchprint_could_not_be_loaded_1bbd9d": "PitchPrint could not be loaded.",
  "creator_dashboard_extended.design_review_pitchprint_did_not_confirm_the_draft_save_025660": "PitchPrint did not confirm the draft save.",
  "creator_dashboard_extended.design_review_pitchprint_draft_saving_is_unavailable_95bc93": "PitchPrint draft saving is unavailable.",
  "creator_dashboard_extended.design_review_pitchprint_public_api_key_is_not_configured_6b08d9": "PitchPrint public API key is not configured.",
  "creator_dashboard_extended.design_review_preview_unavailable_a868ce": "Preview unavailable",
  "creator_dashboard_extended.design_review_printing_method_is_missing_please_return_to_add_1ef7c0": "Printing method is missing. Please return to Add Product and start a new design.",
  "creator_dashboard_extended.design_review_printing_method_value_abb664": "Printing Method: {dynamic}",
  "creator_dashboard_extended.design_review_product_ede978": "Product",
  "creator_dashboard_extended.design_review_resubmit_design_32d113": "Resubmit Design",
  "creator_dashboard_extended.design_review_review_your_design_before_submitting_it_for_approval_441b09": "Review your design before submitting it for approval.",
  "creator_dashboard_extended.design_review_saved_da6883": "Saved",
  "creator_dashboard_extended.design_review_settings_could_not_be_saved_713896": "Settings could not be saved.",
  "creator_dashboard_extended.design_review_show_this_product_in_creator_content_8919b6": "Show this product in Creator Content",
  "creator_dashboard_extended.design_review_submit_design_b29929": "Submit Design",
  "creator_dashboard_extended.design_review_this_creator_product_is_no_longer_editable_64ddf2": "This Creator Product is no longer editable.",
  "creator_dashboard_extended.design_review_this_product_is_not_available_for_design_yet_660da0": "This product is not available for design yet.",
  "creator_dashboard_extended.design_review_this_product_will_appear_on_the_creator_content_81f76c": "This product will appear on the Creator Content page after it is approved and published. Turn this off if you do not want it shown there.",
  "creator_dashboard_extended.design_review_unable_to_load_the_saved_design_please_try_c8d70e": "Unable to load the saved design. Please try again.",
  "creator_dashboard_extended.design_review_unable_to_open_the_designer_please_try_again_985d59": "Unable to open the designer. Please try again.",
  "creator_dashboard_extended.design_review_unsaved_changes_b299d9": "Unsaved changes",
  "creator_dashboard_extended.design_review_updating_e4ca41": "Updating…",
  "creator_dashboard_extended.design_review_we_couldn_t_load_your_saved_design_please_be5661": "We couldn't load your saved design. Please return to the editor and save the design again.",
  "creator_dashboard_extended.design_review_we_couldn_t_save_your_draft_please_try_5bf793": "We couldn't save your draft. Please try again.",
  "creator_dashboard_extended.design_tool_creator_product_dd7e41": "Creator Product",
  "creator_dashboard_extended.design_tool_image_logo_33cf9f": "Image / Logo",
  "creator_dashboard_extended.design_tool_pitchprint_is_not_configured_for_this_product_f8ddb6": "PitchPrint is not configured for this product.",
  "creator_dashboard_extended.design_tool_pitchprint_returned_a_design_for_a_different_creator_dd8334": "PitchPrint returned a design for a different Creator Product.",
  "creator_dashboard_extended.design_tool_pitchprint_returned_conflicting_embroidery_artwork_types_55ea1d": "PitchPrint returned conflicting embroidery artwork types.",
  "creator_dashboard_extended.design_tool_pitchprint_returned_conflicting_saved_project_ids_please_save_fc1f23": "PitchPrint returned conflicting saved project IDs. Please save the design again.",
  "creator_dashboard_extended.design_tool_product_color_c475bf": "Product color",
  "creator_dashboard_extended.design_tool_saved_view_value_726bb1": "Saved view {dynamic}",
  "creator_dashboard_extended.design_tool_size_0c2cb9": "Size",
  "creator_dashboard_extended.design_tool_submit_design_6e4118": "SUBMIT DESIGN",
  "creator_dashboard_extended.design_tool_text_only_e19927": "Text only",
  "creator_dashboard_extended.design_tool_the_printing_method_returned_by_pitchprint_does_not_267cd1": "The printing method returned by PitchPrint does not match this Creator Product.",
  "creator_dashboard_extended.design_tool_this_is_how_your_design_will_look_submit_e0eaa5": "This is how your design will look. Submit it for admin review now?",
  "creator_dashboard_extended.design_tool_value_5bad92": "{dynamic}...",
  "creator_dashboard_extended.mobile_navigation_home_099c01": "Home",
  "creator_dashboard_extended.mobile_navigation_mobile_creator_dashboard_navigation_46daed": "Mobile creator dashboard navigation",
  "creator_dashboard_extended.mobile_navigation_no_sales_yet_348540": "No sales yet",
  "creator_dashboard_extended.mobile_navigation_products_d8c35f": "Products",
  "creator_dashboard_extended.mobile_navigation_sales_90484f": "Sales",
  "creator_dashboard_extended.mobile_navigation_your_top_performing_products_will_appear_here_once_6229b5": "Your top performing products will appear here once you start getting sales.",
  "creator_dashboard_extended.navigation_and_access_add_product_715718": "Add Product",
  "creator_dashboard_extended.navigation_and_access_my_products_91b0bc": "My Products",
  "creator_dashboard_extended.navigation_and_access_referrals_53b1ed": "Referrals",
  "creator_dashboard_extended.navigation_and_access_sales_earnings_5d62bd": "Sales & Earnings",
  "creator_dashboard_extended.navigation_and_access_withdraw_103b26": "Withdraw",
  "creator_dashboard_extended.notifications_banner_and_sharing_approved_value_345af7": "Approved {dynamic}",
  "creator_dashboard_extended.notifications_banner_and_sharing_archived_restore_it_if_you_want_to_continue_8f2630": "Archived. Restore it if you want to continue this product.",
  "creator_dashboard_extended.notifications_banner_and_sharing_change_image_fefd84": "Change image",
  "creator_dashboard_extended.notifications_banner_and_sharing_collection_banner_removed_b932d8": "Collection banner removed.",
  "creator_dashboard_extended.notifications_banner_and_sharing_collection_banner_updated_8639bc": "Collection banner updated.",
  "creator_dashboard_extended.notifications_banner_and_sharing_copied_379490": "Copied",
  "creator_dashboard_extended.notifications_banner_and_sharing_copy_65eaa2": "Copy",
  "creator_dashboard_extended.notifications_banner_and_sharing_copy_failed_14b3c6": "Copy failed",
  "creator_dashboard_extended.notifications_banner_and_sharing_copy_failed_f2c489": "Copy failed.",
  "creator_dashboard_extended.notifications_banner_and_sharing_copy_the_referral_link_manually_fc8de2": "Copy the referral link manually.",
  "creator_dashboard_extended.notifications_banner_and_sharing_creator_account_approved_0272e3": "Creator account approved",
  "creator_dashboard_extended.notifications_banner_and_sharing_draft_saved_finish_the_design_and_submit_it_a13858": "Draft saved. Finish the design and submit it for review when ready.",
  "creator_dashboard_extended.notifications_banner_and_sharing_image_selected_save_changes_to_publish_it_0b28f7": "Image selected. Save changes to publish it.",
  "creator_dashboard_extended.notifications_banner_and_sharing_needs_changes_open_the_product_to_review_feedback_761ada": "Needs changes. Open the product to review feedback and resubmit.",
  "creator_dashboard_extended.notifications_banner_and_sharing_published_and_available_in_your_customhouse_collection_fa5415": "Published and available in your CustomHouse collection.",
  "creator_dashboard_extended.notifications_banner_and_sharing_ready_now_2f9075": "Ready now",
  "creator_dashboard_extended.notifications_banner_and_sharing_referral_link_copied_44c8ba": "Referral link copied.",
  "creator_dashboard_extended.notifications_banner_and_sharing_remove_banner_9a14c5": "Remove Banner",
  "creator_dashboard_extended.notifications_banner_and_sharing_remove_collection_banner_f9b01d": "Remove collection banner?",
  "creator_dashboard_extended.notifications_banner_and_sharing_removing_00603e": "Removing...",
  "creator_dashboard_extended.notifications_banner_and_sharing_saving_collection_banner_fbd278": "Saving collection banner...",
  "creator_dashboard_extended.notifications_banner_and_sharing_selected_value_da2e2d": "Selected: {dynamic}",
  "creator_dashboard_extended.notifications_banner_and_sharing_submitted_for_admin_review_we_ll_update_you_03f9fa": "Submitted for admin review. We’ll update you when a decision is made.",
  "creator_dashboard_extended.notifications_banner_and_sharing_this_clears_the_banner_image_title_and_description_e2769b": "This clears the banner image, title, and description from your public collection.",
  "creator_dashboard_extended.notifications_banner_and_sharing_updated_recently_0c6177": "Updated recently",
  "creator_dashboard_extended.notifications_banner_and_sharing_you_can_create_products_publish_approved_designs_and_f69c4b": "You can create products, publish approved designs, and track earnings from your dashboard.",
  "creator_dashboard_extended.overview_and_referrals_commission_earnings_line_chart_9d85a1": "Commission earnings line chart",
  "creator_dashboard_extended.overview_and_referrals_design_5e8695": "Design",
  "creator_dashboard_extended.overview_and_referrals_designs_you_submit_for_review_will_appear_here_a6d2ae": "Designs you submit for review will appear here.",
  "creator_dashboard_extended.overview_and_referrals_edit_design_e3a8af": "Edit Design",
  "creator_dashboard_extended.overview_and_referrals_no_submissions_yet_f551f8": "No submissions yet.",
  "creator_dashboard_extended.overview_and_referrals_referred_creator_3e56b0": "Referred creator",
  "creator_dashboard_extended.overview_and_referrals_refund_adjustments_value_3b384c": "Refund adjustments: {dynamic}",
  "creator_dashboard_extended.overview_and_referrals_unnamed_creator_ac3e70": "Unnamed creator",
  "creator_dashboard_extended.overview_and_referrals_untitled_design_a42f77": "Untitled design",
  "creator_dashboard_extended.overview_and_referrals_value_sold_08c570": "{dynamic} sold",
  "creator_dashboard_extended.overview_and_referrals_view_product_212185": "View Product",
  "creator_dashboard_extended.overview_and_referrals_view_status_cf2998": "View status",
  "creator_dashboard_extended.payout_method_editor_account_holder_name_9a4fba": "Account Holder Name",
  "creator_dashboard_extended.payout_method_editor_account_number_a74e2d": "Account number",
  "creator_dashboard_extended.payout_method_editor_bank_name_b9ba21": "Bank Name",
  "creator_dashboard_extended.payout_method_editor_bank_name_fc966b": "Bank name",
  "creator_dashboard_extended.payout_method_editor_close_payout_method_editor_e11fde": "Close payout method editor",
  "creator_dashboard_extended.payout_method_editor_current_saved_details_032091": "Current saved details",
  "creator_dashboard_extended.payout_method_editor_edit_payout_method_ce490d": "Edit payout method",
  "creator_dashboard_extended.payout_method_editor_edit_payout_method_d189b7": "Edit Payout Method",
  "creator_dashboard_extended.payout_method_editor_enter_new_details_for_this_saved_method_a99270": "Enter new details for this saved method.",
  "creator_dashboard_extended.payout_method_editor_full_legal_name_071023": "Full legal name",
  "creator_dashboard_extended.payout_method_editor_local_account_number_a4c202": "Local Account Number",
  "creator_dashboard_extended.payout_method_editor_paypal_email_c70767": "PayPal Email",
  "creator_dashboard_extended.payout_method_editor_routing_clearing_number_479035": "Routing / Clearing Number",
  "creator_dashboard_extended.payout_method_editor_routing_number_6cd9a5": "Routing number",
  "creator_dashboard_extended.payout_method_editor_saved_destination_de3c8b": "Saved destination",
  "creator_dashboard_extended.payout_method_editor_set_as_default_cac46e": "Set as default",
  "creator_dashboard_extended.payout_method_editor_you_example_com_22ad5d": "you@example.com",
  "creator_dashboard_extended.products_active_57dc09": "Active",
  "creator_dashboard_extended.products_all_91219b": "All",
  "creator_dashboard_extended.products_base_product_value_e24bdc": "Base product: {dynamic}",
  "creator_dashboard_extended.products_changes_requested_by_review_454779": "Changes requested by review.",
  "creator_dashboard_extended.products_choose_a_base_product_and_start_a_new_8a695d": "Choose a base product and start a new creator design.",
  "creator_dashboard_extended.products_clear_search_84d269": "Clear Search",
  "creator_dashboard_extended.products_create_product_a9f796": "Create Product",
  "creator_dashboard_extended.products_create_your_first_product_from_an_approved_customhouse_c1d70b": "Create your first product from an approved CustomHouse base product.",
  "creator_dashboard_extended.products_creator_products_could_not_be_loaded_39d1fc": "Creator Products could not be loaded.",
  "creator_dashboard_extended.products_design_actions_fdeed5": "Design actions",
  "creator_dashboard_extended.products_drafts_d9205f": "Drafts",
  "creator_dashboard_extended.products_eligible_base_products_could_not_be_loaded_868a24": "Eligible base products could not be loaded.",
  "creator_dashboard_extended.products_filter_designs_d8c12e": "Filter designs",
  "creator_dashboard_extended.products_manage_your_designs_review_status_and_published_products_f679fe": "Manage your designs, review status, and published products.",
  "creator_dashboard_extended.products_my_designs_7d5c6c": "My Designs",
  "creator_dashboard_extended.products_newest_9b4dbf": "Newest",
  "creator_dashboard_extended.products_no_description_yet_c30897": "No description yet.",
  "creator_dashboard_extended.products_no_designs_match_value_cdb593": "No designs match \"{dynamic}\".",
  "creator_dashboard_extended.products_no_products_yet_1696ab": "No products yet",
  "creator_dashboard_extended.products_no_value_designs_yet_f97f5f": "No {dynamic} designs yet.",
  "creator_dashboard_extended.products_oldest_5689a3": "Oldest",
  "creator_dashboard_extended.products_published_first_e5656c": "Published First",
  "creator_dashboard_extended.products_recently_updated_fe10a5": "Recently Updated",
  "creator_dashboard_extended.products_search_your_designs_d932b1": "Search your designs",
  "creator_dashboard_extended.products_show_all_521a02": "Show All",
  "creator_dashboard_extended.products_sort_designs_6aac2d": "Sort designs",
  "creator_dashboard_extended.products_start_a_new_design_eb83a6": "Start a New Design",
  "creator_dashboard_extended.products_try_a_different_title_description_or_base_product_01fd04": "Try a different title, description, or base product.",
  "creator_dashboard_extended.products_updated_just_now_5416c4": "Updated just now",
  "creator_dashboard_extended.products_updated_value_60732f": "Updated {dynamic}",
  "creator_dashboard_extended.products_updated_value_hr_ago_484170": "Updated {dynamic} hr ago",
  "creator_dashboard_extended.products_updated_value_min_ago_94afd4": "Updated {dynamic} min ago",
  "creator_dashboard_extended.products_your_designs_will_appear_here_when_they_reach_ccc898": "Your designs will appear here when they reach this status.",
  "creator_dashboard_extended.profile_editor_add_a_clear_profile_photo_07b3d8": "Add a clear profile photo",
  "creator_dashboard_extended.profile_editor_additional_social_profile_urls_700e98": "Additional Social/Profile URLs",
  "creator_dashboard_extended.profile_editor_back_to_account_71eddd": "← Back to Account",
  "creator_dashboard_extended.profile_editor_close_profile_update_form_427396": "Close profile update form",
  "creator_dashboard_extended.profile_editor_country_d48d0a": "Country *",
  "creator_dashboard_extended.profile_editor_creator_profile_picture_29189e": "Creator profile picture",
  "creator_dashboard_extended.profile_editor_great_job_add_portfolio_and_categories_to_complete_aa39a4": "Great job! Add portfolio and categories to complete your profile.",
  "creator_dashboard_extended.profile_editor_i_agree_to_the_creator_terms_e7cd42": "I agree to the Creator Terms.",
  "creator_dashboard_extended.profile_editor_jpg_png_or_webp_use_a_clear_square_0a135f": "JPG, PNG or WebP. Use a clear square image for best results.",
  "creator_dashboard_extended.profile_editor_keep_your_information_up_to_date_4fd0e7": "Keep your information up to date",
  "creator_dashboard_extended.profile_editor_keep_your_profile_and_creator_presence_up_to_a40568": "Keep your profile and creator presence up to date.",
  "creator_dashboard_extended.profile_editor_one_https_url_per_line_c48706": "One HTTPS URL per line",
  "creator_dashboard_extended.profile_editor_other_dc43f7": "Other",
  "creator_dashboard_extended.profile_editor_portfolio_url_49dbde": "Portfolio URL",
  "creator_dashboard_extended.profile_editor_primary_platform_c530e9": "Primary Platform",
  "creator_dashboard_extended.profile_editor_primary_profile_url_c9081b": "Primary Profile URL",
  "creator_dashboard_extended.profile_editor_profile_completeness_080f19": "Profile completeness",
  "creator_dashboard_extended.profile_editor_profile_photo_44bf32": "Profile photo",
  "creator_dashboard_extended.profile_editor_profile_tips_155d25": "Profile tips",
  "creator_dashboard_extended.profile_editor_share_your_portfolio_or_social_link_9af8a1": "Share your portfolio or social link",
  "creator_dashboard_extended.profile_editor_short_creator_bio_90245a": "Short Creator Bio",
  "creator_dashboard_extended.profile_editor_view_my_collection_855a00": "View my collection",
  "creator_dashboard_extended.profile_editor_write_a_short_and_engaging_bio_5bec62": "Write a short and engaging bio",
  "creator_dashboard_extended.profile_editor_your_information_is_visible_on_your_creator_profile_73b12a": "Your information is visible on your creator profile and collection. Make sure all information is accurate and up to date.",
  "creator_dashboard_extended.referrals_all_statuses_086aac": "All statuses",
  "creator_dashboard_extended.referrals_before_refunds_ce9b7d": "Before refunds",
  "creator_dashboard_extended.referrals_earning_history_7a538d": "Earning History",
  "creator_dashboard_extended.referrals_final_entitlement_b2ec66": "Final Entitlement",
  "creator_dashboard_extended.referrals_no_referral_earnings_yet_9ed7b8": "No referral earnings yet.",
  "creator_dashboard_extended.referrals_no_referred_creators_have_generated_referral_earnings_yet_015f6a": "No referred creators have generated referral earnings yet.",
  "creator_dashboard_extended.referrals_original_2_4ef583": "Original 2%",
  "creator_dashboard_extended.referrals_original_plus_adjustments_4a1171": "Original plus adjustments",
  "creator_dashboard_extended.referrals_referral_financial_overview_0aac76": "Referral financial overview",
  "creator_dashboard_extended.referrals_referred_creator_statuses_407846": "Referred creator statuses",
  "creator_dashboard_extended.referrals_referred_creators_1f662b": "Referred Creators",
  "creator_dashboard_extended.referrals_refund_adjustments_5384db": "Refund Adjustments",
  "creator_dashboard_extended.referrals_returns_and_reversals_510991": "Returns and reversals",
  "creator_dashboard_extended.referrals_suspended_a3df40": "Suspended",
  "creator_dashboard_extended.sales_and_earnings_final_entitlement_9cc443": "Final entitlement",
  "creator_dashboard_extended.sales_and_earnings_referral_earnings_4532c8": "Referral Earnings",
  "creator_dashboard_extended.sales_and_earnings_sales_and_earnings_f2543e": "Sales and Earnings",
  "creator_dashboard_extended.sales_and_earnings_sales_overview_8e015e": "Sales overview",
  "creator_dashboard_extended.sales_and_earnings_track_your_all_time_sales_earnings_orders_and_6f51df": "Track your all-time sales, earnings, orders, and recent activity.",
  "creator_dashboard_extended.submission_feedback_close_submission_message_eeac00": "Close submission message",
  "creator_dashboard_extended.submission_feedback_design_submission_c0280e": "Design Submission",
  "creator_dashboard_extended.submission_feedback_we_will_show_the_latest_status_in_your_a7e770": "We will show the latest status in your product list.",
  "creator_dashboard_extended.withdrawals_and_payouts_active_payout_methods_can_be_selected_for_withdrawals_e52006": "Active payout methods can be selected for withdrawals.",
  "creator_dashboard_extended.withdrawals_and_payouts_add_a_payout_method_before_requesting_a_withdrawal_6e6c47": "Add a payout method before requesting a withdrawal.",
  "creator_dashboard_extended.withdrawals_and_payouts_add_a_payout_method_first_770c60": "Add a payout method first",
  "creator_dashboard_extended.withdrawals_and_payouts_add_payout_method_ed56fc": "Add Payout Method",
  "creator_dashboard_extended.withdrawals_and_payouts_all_payout_methods_saved_707d53": "All payout methods saved",
  "creator_dashboard_extended.withdrawals_and_payouts_already_paid_179a1d": "Already Paid",
  "creator_dashboard_extended.withdrawals_and_payouts_amount_c00227": "Amount",
  "creator_dashboard_extended.withdrawals_and_payouts_available_balance_fa8d91": "Available balance",
  "creator_dashboard_extended.withdrawals_and_payouts_available_to_withdraw_8e64a3": "Available to Withdraw",
  "creator_dashboard_extended.withdrawals_and_payouts_balance_d1cb04": "Balance",
  "creator_dashboard_extended.withdrawals_and_payouts_bank_transfer_a5579a": "Bank Transfer",
  "creator_dashboard_extended.withdrawals_and_payouts_cancel_edit_db7729": "Cancel Edit",
  "creator_dashboard_extended.withdrawals_and_payouts_current_total_earnings_920cb3": "Current Total Earnings",
  "creator_dashboard_extended.withdrawals_and_payouts_date_d517a0": "Date",
  "creator_dashboard_extended.withdrawals_and_payouts_default_d5a0ed": "Default",
  "creator_dashboard_extended.withdrawals_and_payouts_disabled_methods_cannot_be_used_for_withdrawals_99ce07": "Disabled methods cannot be used for withdrawals.",
  "creator_dashboard_extended.withdrawals_and_payouts_edit_value_method_afda67": "Edit {dynamic} Method",
  "creator_dashboard_extended.withdrawals_and_payouts_edit_value_payout_method_a8393a": "Edit {dynamic} payout method",
  "creator_dashboard_extended.withdrawals_and_payouts_enter_iban_or_use_local_account_details_9500a8": "Enter IBAN or use local account details",
  "creator_dashboard_extended.withdrawals_and_payouts_enter_paypal_email_5aca03": "Enter PayPal email",
  "creator_dashboard_extended.withdrawals_and_payouts_manage_your_saved_payout_methods_or_add_a_9f9ca8": "Manage your saved payout methods or add a new one.",
  "creator_dashboard_extended.withdrawals_and_payouts_manual_payouts_b6308f": "Manual payouts",
  "creator_dashboard_extended.withdrawals_and_payouts_method_a9945b": "Method",
  "creator_dashboard_extended.withdrawals_and_payouts_no_active_payout_method_available_b09b4e": "No active payout method available",
  "creator_dashboard_extended.withdrawals_and_payouts_no_active_payout_method_is_available_edit_or_bb1f9c": "No active payout method is available. Edit or add a valid payout method before requesting a withdrawal.",
  "creator_dashboard_extended.withdrawals_and_payouts_no_payout_requests_yet_539397": "No payout requests yet.",
  "creator_dashboard_extended.withdrawals_and_payouts_no_saved_payout_methods_yet_173823": "No saved payout methods yet.",
  "creator_dashboard_extended.withdrawals_and_payouts_note_628063": "Note",
  "creator_dashboard_extended.withdrawals_and_payouts_optional_note_for_admin_37447e": "Optional note for admin",
  "creator_dashboard_extended.withdrawals_and_payouts_payout_balance_fb2b44": "Payout balance",
  "creator_dashboard_extended.withdrawals_and_payouts_payout_history_910a17": "Payout History",
  "creator_dashboard_extended.withdrawals_and_payouts_payout_method_66b5a0": "Payout Method",
  "creator_dashboard_extended.withdrawals_and_payouts_payout_method_978587": "Payout method",
  "creator_dashboard_extended.withdrawals_and_payouts_payout_method_saved_successfully_1a69db": "Payout method saved successfully.",
  "creator_dashboard_extended.withdrawals_and_payouts_payout_method_updated_successfully_3d9cd7": "Payout method updated successfully.",
  "creator_dashboard_extended.withdrawals_and_payouts_payout_methods_abb7d5": "Payout Methods",
  "creator_dashboard_extended.withdrawals_and_payouts_pending_withdrawal_99ebbd": "Pending Withdrawal",
  "creator_dashboard_extended.withdrawals_and_payouts_product_referral_83b096": "Product + referral",
  "creator_dashboard_extended.withdrawals_and_payouts_reference_b22a29": "Reference",
  "creator_dashboard_extended.withdrawals_and_payouts_reference_value_30ec83": "Reference: {dynamic}",
  "creator_dashboard_extended.withdrawals_and_payouts_request_manual_payouts_from_your_available_creator_balance_b2d851": "Request manual payouts from your available creator balance.",
  "creator_dashboard_extended.withdrawals_and_payouts_request_withdrawal_2b2aa1": "Request Withdrawal",
  "creator_dashboard_extended.withdrawals_and_payouts_reserved_86c1a2": "Reserved",
  "creator_dashboard_extended.withdrawals_and_payouts_review_the_saved_details_below_and_update_only_98c76a": "Review the saved details below and update only what needs to change.",
  "creator_dashboard_extended.withdrawals_and_payouts_save_method_90b7a2": "Save Method",
  "creator_dashboard_extended.withdrawals_and_payouts_saved_methods_4cb0fe": "Saved Methods",
  "creator_dashboard_extended.withdrawals_and_payouts_saving_changes_3cd421": "Saving changes...",
  "creator_dashboard_extended.withdrawals_and_payouts_saving_payout_method_862428": "Saving payout method...",
  "creator_dashboard_extended.withdrawals_and_payouts_submit_a_withdrawal_request_using_your_saved_method_c9636a": "Submit a withdrawal request using your saved method.",
  "creator_dashboard_extended.withdrawals_and_payouts_type_da14ae": "Type",
  "creator_dashboard_extended.withdrawals_and_payouts_unable_to_request_withdrawal_a4a9e8": "Unable to request withdrawal.",
  "creator_dashboard_extended.withdrawals_and_payouts_unable_to_update_payout_method_6bbafa": "Unable to update payout method.",
  "creator_dashboard_extended.withdrawals_and_payouts_use_the_3_dot_button_on_a_saved_831b96": "Use the 3-dot button on a saved method to edit its details.",
  "creator_dashboard_extended.withdrawals_and_payouts_value_is_active_5ebdd7": "{dynamic} is active.",
  "creator_dashboard_extended.withdrawals_and_payouts_value_is_not_active_yet_19f0c7": "{dynamic} is not active yet.",
  "creator_dashboard_extended.withdrawals_and_payouts_we_could_not_open_this_payout_method_refresh_d9a7dd": "We could not open this payout method. Refresh and try again.",
  "creator_dashboard_extended.withdrawals_and_payouts_withdraw_earnings_f34276": "Withdraw earnings",
  "creator_dashboard_extended.withdrawals_and_payouts_withdrawal_request_submitted_successfully_375379": "Withdrawal request submitted successfully.",
  "creator_dashboard.updated_day_ago": "Updated 1 day ago",
  "creator_dashboard.updated_days_ago": "Updated {count} days ago",
  "creator_dashboard.share_collection": "{name}'s Custom House collection",
  "creator_dashboard.base_product": "Base product",
  "creator_dashboard.status_pending": "Pending",
  "creator_dashboard.status_rejected": "Rejected",
  "creator_dashboard.status_published": "Published",
  "creator_dashboard.status_archived": "Archived",
  "creator_dashboard.status_submitted": "Submitted",
  "creator_dashboard.view_details": "View Details",
  "creator_dashboard.edit_details": "Edit Details",
  "creator_dashboard.submit_for_review": "Submit for Review",
  "creator_dashboard.resubmit_for_review": "Resubmit for Review",
  "creator_dashboard.continue_design": "Continue Design",
  "creator_dashboard.view_collection": "View Collection",
  "creator_dashboard.product_status_updated": "Product status updated.",
  "creator_dashboard.share_creator_collection": "Custom House creator collection",
  "creator_dashboard.status_disabled": "Disabled",
  "creator_dashboard.deactivate_confirmation": "This will deactivate your public Creator profile and pause Creator participation. Your Shopify customer account, orders, earnings, payouts, and audit history stay preserved. Type DEACTIVATE to continue.",
  "creator_dashboard.deactivating": "Deactivating..."
};
/* customhouse-dashboard-english-fallback:end */

let dashboardTranslationCache = null;
let dashboardTranslationCacheLocale = null;
let dashboardLocaleCatalogs = {};
let dashboardLocaleCatalogPromise = null;
let dashboardLocaleCatalogUrl = null;

function interpolateDashboardText(template, values) {
  return template.replace(/\{([A-Za-z0-9_]+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match,
  );
}

function dashboardCatalogs() {
  const catalogs = dashboardLocaleCatalogs;
  return catalogs && typeof catalogs === "object" ? catalogs : {};
}

export async function loadDashboardLocaleCatalogs(root) {
  const configuredUrl = root?.dataset?.dashboardLocalesSrc;
  if (!configuredUrl) {
    throw new Error("Creator Dashboard locale asset URL is missing.");
  }

  const baseUrl =
    typeof document !== "undefined" && document.baseURI
      ? document.baseURI
      : import.meta.url;
  const resolvedUrl = new URL(configuredUrl, baseUrl).href;

  if (
    dashboardLocaleCatalogPromise &&
    dashboardLocaleCatalogUrl === resolvedUrl
  ) {
    return dashboardLocaleCatalogPromise;
  }

  dashboardLocaleCatalogUrl = resolvedUrl;
  dashboardLocaleCatalogPromise = import(resolvedUrl).then((module) => {
    const catalogs = module.CUSTOMHOUSE_DASHBOARD_LOCALES;
    if (
      !catalogs ||
      typeof catalogs !== "object" ||
      typeof catalogs.sv !== "object" ||
      typeof catalogs.en !== "object"
    ) {
      throw new Error("Creator Dashboard locale catalog is invalid.");
    }
    dashboardLocaleCatalogs = catalogs;
    dashboardTranslationCache = null;
    dashboardTranslationCacheLocale = null;
    return catalogs;
  });

  return dashboardLocaleCatalogPromise;
}

function activeDashboardLocale(root) {
  const configured = root?.dataset?.dashboardLocale;
  if (configured) return dashboardLocale(configured);
  if (typeof document !== "undefined") {
    return dashboardLocale(document.documentElement.lang);
  }
  return "en";
}

function dashboardTranslations(locale = activeDashboardLocale()) {
  if (
    dashboardTranslationCache &&
    dashboardTranslationCacheLocale === locale
  ) {
    return dashboardTranslationCache;
  }
  const catalogs = dashboardCatalogs();
  dashboardTranslationCacheLocale = locale;
  dashboardTranslationCache = catalogs[locale] || {};
  return dashboardTranslationCache;
}

function dashboardTranslate(key, values = {}) {
  const translations = dashboardTranslations();
  const template = translations[key] || DASHBOARD_ENGLISH_FALLBACK[key] || key;
  return interpolateDashboardText(template, values);
}

function dashboardStaticTranslationMap(locale) {
  const catalogs = dashboardCatalogs();
  const english = { ...DASHBOARD_ENGLISH_FALLBACK, ...(catalogs.en || {}) };
  const localized = locale === "en" ? english : (catalogs[locale] || catalogs.sv || {});
  const translations = new Map();
  Object.entries(english).forEach(([key, value]) => {
    const translated = localized[key];
    if (
      typeof value === "string" &&
      typeof translated === "string" &&
      value !== translated &&
      !value.includes("{dynamic}")
    ) {
      translations.set(value, translated);
    }
  });
  return translations;
}

function localizeDashboardStaticValue(value, translations) {
  if (!value || translations.size === 0) return value;
  const leading = value.match(/^\s*/)?.[0] || "";
  const trailing = value.match(/\s*$/)?.[0] || "";
  const content = value.slice(leading.length, value.length - trailing.length);
  const direct = translations.get(content);
  if (direct) return `${leading}${direct}${trailing}`;

  for (const suffix of [" *", ":", "…", "..."]) {
    if (!content.endsWith(suffix)) continue;
    const translated = translations.get(content.slice(0, -suffix.length));
    if (translated) return `${leading}${translated}${suffix}${trailing}`;
  }
  return value;
}

export function localizeDashboardStaticContent(root) {
  const locale = activeDashboardLocale(root);
  if (locale === "en") return;
  const translations = dashboardStaticTranslationMap(locale);
  const showText = document.defaultView?.NodeFilter?.SHOW_TEXT ?? 4;
  const walker = document.createTreeWalker(root, showText);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((node) => {
    const parent = node.parentElement;
    if (
      !parent ||
      parent.closest("script,style,noscript,[translate='no'],.notranslate")
    ) {
      return;
    }
    node.nodeValue = localizeDashboardStaticValue(
      node.nodeValue || "",
      translations,
    );
  });
  root.querySelectorAll("[aria-label],[placeholder],[title]").forEach((element) => {
    ["aria-label", "placeholder", "title"].forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      element.setAttribute(
        attribute,
        localizeDashboardStaticValue(
          element.getAttribute(attribute) || "",
          translations,
        ),
      );
    });
  });
}
const DASHBOARD_ENDPOINT = "/apps/customhouse/api/creator-dashboard";
const PROFILE_IMAGE_ENDPOINT = "/apps/customhouse/api/creator-profile-upload";
const PROFILE_UPDATE_ENDPOINT = "/apps/customhouse/api/creator-profile";
const COLLECTION_BANNER_ENDPOINT = "/apps/customhouse/api/creator-collection-banner";
const CREATOR_PRODUCTS_ENDPOINT = "/apps/customhouse/api/creator-products";
const CREATOR_BASE_PRODUCTS_ENDPOINT = "/apps/customhouse/api/creator-base-products";
const PAYOUT_METHODS_ENDPOINT = "/apps/customhouse/api/payout-methods";
const PAYOUTS_ENDPOINT = "/apps/customhouse/api/payouts";
const CREATOR_PITCHPRINT_IDENTITY_ENDPOINT =
  "/apps/customhouse/api/creator-pitchprint-identity";
const REFERRAL_CLAIM_ENDPOINT = "/apps/customhouse/api/referral/claim";
const PENDING_REFERRAL_COOKIE = "customhouse_referral_pending";
const PITCHPRINT_CLIENT_SRC = "https://pitchprint.io/rsc/js/client.js";
const JQUERY_SRC = "https://code.jquery.com/jquery-3.7.1.min.js";
const CREATOR_DRAFT_AUTOSAVE_DEBOUNCE_MS = 3500;
const CREATOR_DRAFT_AUTOSAVE_HEARTBEAT_MS = 12000;
const CREATOR_DRAFT_SAVE_TIMEOUT_MS = 30000;
const CUSTOMHOUSE_START_DESIGN_CLICK_VALIDATION_V3 = "click-validation-v3";
const CREATOR_PRINTING_METHOD_REQUIRED_MESSAGE =
  "Please select a printing method before you start.";
let creatorProductsLoadPromise = null;
let creatorBaseProductsLoadPromise = null;
let creatorDashboardLoadPromise = null;

const DASHBOARD_STATE_COPY = {
  sv: {
    missing: "Ingen Creator-ansökan hittades.",
    loggedOut: "Logga in för att öppna din Creator Dashboard.",
    notSubmitted: "Ingen Creator-ansökan hittades. Ansök om att bli en Creator.",
    syncConflict: "Ditt Creator-konto behöver granskas av en administratör.",
    pending: "Din Creator-ansökan granskas.",
    welcome: "Välkommen, {name}.",
    rejected: "Din Creator-ansökan avvisades.",
    rejectedReason: "Din Creator-ansökan avvisades: {reason}",
    suspended: "Ditt Creator-konto är avstängt.",
    suspendedReason: "Ditt Creator-konto är avstängt: {reason}",
    loading: "Laddar...",
    loadError: "Din Creator Dashboard kunde inte laddas. Försök igen.",
    displayError: "Din Creator Dashboard kunde inte visas. Uppdatera sidan.",
    selectedImage: "Vald profilbild",
    imageSelected: "Bilden har valts. Klicka på Ladda upp för att spara den.",
    chooseImage: "Välj en bild först.",
    uploading: "Laddar upp...",
    localeLoadError:
      "Språkfilerna för Creator Dashboard kunde inte laddas. Uppdatera sidan och försök igen.",
  },
  en: {
    missing: "No creator application was found.",
    loggedOut: "Please sign in to access your creator dashboard.",
    notSubmitted: "No creator application was found. Apply to become a creator.",
    syncConflict: "Your creator account needs administrator review.",
    pending: "Your creator application is under review.",
    welcome: "Welcome, {name}.",
    rejected: "Your creator application was rejected.",
    rejectedReason: "Your creator application was rejected: {reason}",
    suspended: "Your creator account is suspended.",
    suspendedReason: "Your creator account is suspended: {reason}",
    loading: "Loading...",
    loadError: "We couldn't load your creator dashboard. Please try again.",
    displayError: "We couldn't display your creator dashboard. Please refresh the page.",
    selectedImage: "Selected profile picture",
    imageSelected: "Image selected. Click upload to save it.",
    chooseImage: "Choose an image first.",
    uploading: "Uploading...",
    localeLoadError:
      "The Creator Dashboard language files could not be loaded. Refresh the page and try again.",
  },
};

function dashboardLocale(value) {
  const candidate = value ?? (typeof document !== "undefined" ? document.documentElement.lang : "");
  return String(candidate || "").toLowerCase().split(/[-_]/)[0] === "en" ? "en" : "sv";
}

function dashboardStateText(locale, key, values = {}) {
  const template = DASHBOARD_STATE_COPY[dashboardLocale(locale)][key] || DASHBOARD_STATE_COPY.sv[key] || key;
  return template.replace(/\{([a-z]+)\}/gi, (match, name) =>
    Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match,
  );
}

/**
 * @param {{
 *   onSave?: (context: {force: boolean, revision: number}) => unknown,
 *   debounceMs?: number,
 *   setTimer?: (callback: () => void, delay: number) => number,
 *   clearTimer?: (timer: number) => void,
 * }} [options]
 */
export function createCreatorDraftAutosaveController({
  onSave,
  debounceMs = CREATOR_DRAFT_AUTOSAVE_DEBOUNCE_MS,
  setTimer = (callback, delay) => window.setTimeout(callback, delay),
  clearTimer = (timer) => window.clearTimeout(timer),
} = {}) {
  if (typeof onSave !== "function") {
    throw new TypeError("Creator draft autosave requires an onSave callback.");
  }
  let timer = null;
  let dirty = false;
  let revision = 0;
  let savedRevision = 0;
  let savePromise = null;

  const cancelScheduledSave = () => {
    if (timer === null) return;
    clearTimer(timer);
    timer = null;
  };
  const flush = async ({ force = false } = {}) => {
    cancelScheduledSave();
    if (savePromise) {
      if (force) dirty = true;
      await savePromise;
      if (dirty) return flush({ force: false });
      return true;
    }
    if (!force && !dirty) return false;
    const targetRevision = revision;
    dirty = false;
    savePromise = Promise.resolve(onSave({ force, revision: targetRevision }))
      .then(() => {
        savedRevision = Math.max(savedRevision, targetRevision);
        return true;
      })
      .catch((error) => {
        dirty = true;
        throw error;
      })
      .finally(() => {
        savePromise = null;
      });
    await savePromise;
    if (dirty) return flush({ force: false });
    return true;
  };
  const markDirty = () => {
    dirty = true;
    revision += 1;
    cancelScheduledSave();
    timer = setTimer(() => {
      timer = null;
      void flush().catch(() => {});
    }, debounceMs);
    return revision;
  };
  const dispose = () => {
    cancelScheduledSave();
    dirty = false;
  };

  return {
    markDirty,
    flush,
    dispose,
    isDirty: () => dirty,
    isSaving: () => Boolean(savePromise),
    state: () => ({ dirty, revision, savedRevision, saving: Boolean(savePromise) }),
  };
}

export function resolveDashboardState(data, locale = "en") {
  if (!data || typeof data !== "object") return { state: "CREATOR_RECORD_MISSING", message: dashboardStateText(locale, "missing") };
  switch (data.state) {
    case "LOGGED_OUT": return { state: "LOGGED_OUT", message: dashboardStateText(locale, "loggedOut") };
    case "APPLICATION_NOT_SUBMITTED": return { state: "APPLICATION_NOT_SUBMITTED", message: dashboardStateText(locale, "notSubmitted") };
    case "NOT_APPLIED": return { state: "NOT_APPLIED", message: dashboardStateText(locale, "missing") };
    case "SYNC_CONFLICT": return { state: "SYNC_CONFLICT", message: dashboardStateText(locale, "syncConflict"), data };
    case "PENDING": return { state: "PENDING", message: dashboardStateText(locale, "pending"), data };
    case "APPROVED": return { state: "APPROVED", message: dashboardStateText(locale, "welcome", { name: data.displayName }), data };
    case "REJECTED": return { state: "REJECTED", message: data.rejectionReason ? dashboardStateText(locale, "rejectedReason", { reason: data.rejectionReason }) : dashboardStateText(locale, "rejected"), data };
    case "SUSPENDED": return { state: "SUSPENDED", message: data.suspensionReason ? dashboardStateText(locale, "suspendedReason", { reason: data.suspensionReason }) : dashboardStateText(locale, "suspended"), data };
    default: return { state: "CREATOR_RECORD_MISSING", message: dashboardStateText(locale, "missing") };
  }
}

export async function loadDashboardState(request, emit, options = {}) {
  const locale = options.locale || "en";
  if (!options.quiet) emit({ state: "LOADING", loading: true, message: dashboardStateText(locale, "loading") });
  try {
    emit({ ...resolveDashboardState(await request(), locale), loading: false });
  } catch {
    if (!options.quiet) emit({ state: "API_ERROR", loading: false, message: dashboardStateText(locale, "loadError") });
  } finally {
    if (!options.quiet) emit({ state: "LOADING_COMPLETE", loading: false });
  }
}

export async function requestDashboard(options = {}, fetcher = fetch) {
  if (!options.sync && creatorDashboardLoadPromise) return creatorDashboardLoadPromise;
  const request = (async () => {
    const url = options.sync ? `${DASHBOARD_ENDPOINT}?sync=1` : DASHBOARD_ENDPOINT;
    const attempts = Math.max(1, Math.min(3, Number(options.attempts) || 3));
    const retryDelayMs = options.retryDelayMs == null
      ? 250
      : Math.max(0, Number(options.retryDelayMs) || 0);
    for (let attempt = 1; attempt <= attempts; attempt += 1) {
      let response;
      try {
        response = await fetcher(url, {
          credentials: "same-origin",
          headers: { Accept: "application/json" },
        });
        const body = await response.json().catch(() => null);
        if (response.ok && body?.ok) return body.data;
        const error = new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_dashboard_request_failed_244e28"));
        error.status = response.status;
        throw error;
      } catch (error) {
        const status = Number(error?.status || response?.status || 0);
        const retryable = status === 0 || status >= 500;
        if (!retryable || attempt === attempts) throw error;
        await new Promise((resolve) => setTimeout(resolve, retryDelayMs * attempt));
      }
    }
    throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_dashboard_request_failed_244e28"));
  })();
  if (!options.sync) creatorDashboardLoadPromise = request;
  try {
    return await request;
  } finally {
    if (!options.sync && creatorDashboardLoadPromise === request) {
      creatorDashboardLoadPromise = null;
    }
  }
}

function readCookie(name) {
  return (document.cookie || "")
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1) || "";
}

function clearCookie(name) {
  const secure = window.location.protocol === "https:" ? dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_secure_1c93cc") : "";
  document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${secure}`;
}

async function claimPendingReferralCookie() {
  const token = readCookie(PENDING_REFERRAL_COOKIE);
  if (!token || window.__customHouseReferralClaimAttempted) return;
  window.__customHouseReferralClaimAttempted = true;
  try {
    const response = await fetch(REFERRAL_CLAIM_ENDPOINT, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ token }),
    });
    const body = await response.json().catch(() => null);
    const status = body?.data?.status || body?.status;
    if (
      response.ok &&
      [
        "CLAIMED",
        "ALREADY_ATTRIBUTED",
        "EXISTING_CREATOR",
        "SELF_REFERRAL",
        "TOKEN_INVALID",
        "TOKEN_EXPIRED",
        "REFERRER_INVALID",
        "SHOP_MISMATCH",
      ].includes(status)
    ) {
      clearCookie(PENDING_REFERRAL_COOKIE);
    }
  } catch {
    // Keep the pending cookie so a later dashboard load can retry.
  }
}

async function uploadProfileImage(form) {
  const response = await fetch(PROFILE_IMAGE_ENDPOINT, {
    method: "POST",
    credentials: "same-origin",
    body: new FormData(form),
    headers: { Accept: "application/json" },
  });
  const body = await response.json();
  if (!response.ok || !body?.ok) throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_profile_upload_failed_5c6ab7"));
  return body.data;
}

async function saveCollectionBanner(form) {
  const response = await fetch(COLLECTION_BANNER_ENDPOINT, {
    method: "POST",
    credentials: "same-origin",
    body: new FormData(form),
    headers: { Accept: "application/json" },
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) {
    throw new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_collection_banner_could_not_be_saved_5e7027"));
  }
  return body.data?.collection;
}

async function removeCollectionBanner() {
  const response = await fetch(COLLECTION_BANNER_ENDPOINT, {
    method: "POST",
    credentials: "same-origin",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ intent: "remove" }),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) {
    throw new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_collection_banner_could_not_be_removed_1b7eba"));
  }
  return body.data?.collection;
}

async function saveProfileUpdate(payload) {
  const response = await fetch(PROFILE_UPDATE_ENDPOINT, {
    method: "POST",
    credentials: "same-origin",
    keepalive: true,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_profile_update_failed_f75072"));
  return body.data;
}

async function deactivateCreatorAccount() {
  const response = await fetch(PROFILE_UPDATE_ENDPOINT, {
    method: "DELETE",
    credentials: "same-origin",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: "{}",
  });
  const body = await response.json();
  if (!response.ok || !body.ok) {
    throw new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.account_creator_account_could_not_be_deactivated_df061e"));
  }
  return body.data;
}

async function removeProfilePhoto(root, message) {
  const buttons = root.querySelectorAll(
    "[data-dashboard-remove-image], [data-profile-modal-remove-photo]",
  );
  buttons.forEach((button) => {
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
  });
  if (message) {
    message.hidden = false;
    message.textContent = dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_removing_photo_8e5b8a");
  }
  try {
    await saveProfileUpdate({ removeProfileImage: true });
    clearProfilePhoto(root);
    if (message) {
      message.hidden = false;
      message.textContent = dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_profile_photo_removed_7b3031");
    }
  } finally {
    buttons.forEach((button) => {
      button.disabled = false;
      button.removeAttribute("aria-busy");
    });
  }
}

async function requestCreatorProducts(options = {}) {
  if (options.fresh && creatorProductsLoadPromise) {
    await creatorProductsLoadPromise.catch(() => {});
  }
  if (!creatorProductsLoadPromise) {
    creatorProductsLoadPromise = (async () => {
      const response = await fetch(CREATOR_PRODUCTS_ENDPOINT, {
        credentials: "same-origin",
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      const body = await response.json();
      if (!response.ok || !body?.ok) throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_creator_products_request_failed_1cf28e"));
      return Array.isArray(body.data?.products) ? body.data.products : [];
    })().finally(() => {
      creatorProductsLoadPromise = null;
    });
  }
  return creatorProductsLoadPromise;
}

async function requestCurrentCreatorProduct(productId) {
  const products = await requestCreatorProducts({ fresh: true });
  const product = products.find((item) => item?.id === productId);
  if (!product) throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_creator_product_could_not_be_loaded_3cd35e"));
  return { product, products };
}

async function savePayoutMethod(payload) {
  const response = await fetch(PAYOUT_METHODS_ENDPOINT, {
    method: "POST",
    credentials: "same-origin",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) throw new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_unable_to_save_payout_method_745deb"));
  return body.data;
}

async function requestPayout(payload) {
  const response = await fetch(PAYOUTS_ENDPOINT, {
    method: "POST",
    credentials: "same-origin",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) throw new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_unable_to_request_payout_653960"));
  return body.data;
}

async function requestCreatorBaseProducts() {
  if (!creatorBaseProductsLoadPromise) {
    creatorBaseProductsLoadPromise = (async () => {
      const response = await fetch(CREATOR_BASE_PRODUCTS_ENDPOINT, {
        credentials: "same-origin",
        headers: { Accept: "application/json" },
      });
      const body = await response.json();
      if (!response.ok || !body?.ok) throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_base_products_request_failed_c04397"));
      return Array.isArray(body.data?.products) ? body.data.products : [];
    })().finally(() => {
      creatorBaseProductsLoadPromise = null;
    });
  }
  return creatorBaseProductsLoadPromise;
}

async function requestPitchPrintIdentity() {
  const response = await fetch(CREATOR_PITCHPRINT_IDENTITY_ENDPOINT, {
    credentials: "same-origin",
    headers: { Accept: "application/json" },
  });
  const body = await response.json();
  if (!response.ok || !body?.ok || !body.data?.userId) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_creator_identity_could_not_be_loaded_40165c"));
  }
  return body.data;
}

async function createCreatorProductDraft(payload) {
  const response = await fetch(CREATOR_PRODUCTS_ENDPOINT, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) throw new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_creator_product_draft_could_not_be_created_16f4d3"));
  return body.data?.product;
}

async function saveCreatorProductPitchPrintProject(productId, payload) {
  const response = await fetch(`${CREATOR_PRODUCTS_ENDPOINT}/${encodeURIComponent(productId)}`, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) {
    throw new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_pitchprint_project_could_not_be_saved_9a2770"));
  }
  return body.data?.product;
}

async function saveCreatorProductPitchPrintDraftSession(productId, payload) {
  const response = await fetch(`${CREATOR_PRODUCTS_ENDPOINT}/${encodeURIComponent(productId)}`, {
    method: "POST",
    credentials: "same-origin",
    keepalive: true,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ action: "save-draft-session", ...payload }),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) {
    throw new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_design_draft_could_not_be_saved_357ba6"));
  }
  return body.data?.product;
}

async function submitCreatorProductForReview(productId, metadata = {}) {
  const response = await fetch(`${CREATOR_PRODUCTS_ENDPOINT}/${encodeURIComponent(productId)}`, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ intent: "submit", ...metadata }),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) {
    throw new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_creator_product_could_not_be_submitted_2e247d"));
  }
  return body.data?.product;
}

async function saveCreatorContentMetadata(productId, metadata) {
  const response = await fetch(`${CREATOR_PRODUCTS_ENDPOINT}/${encodeURIComponent(productId)}`, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ action: "update-creator-content", ...metadata }),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) {
    throw new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_creator_content_settings_could_not_be_saved_eeb17b"));
  }
  return body.data?.product;
}

export async function saveCreatorFinalProject({
  creatorProductId,
  savePayload,
  saveProject = saveCreatorProductPitchPrintProject,
}) {
  const productId = String(creatorProductId || "").trim();
  const expectedProjectId = String(savePayload?.projectId || "").trim();
  if (!productId) throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_creator_product_is_missing_from_the_final_submission_7770c0"));
  if (!expectedProjectId) throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_pitchprint_did_not_return_a_saved_project_for_f1468b"));

  const saved = await saveProject(productId, savePayload);
  if (!saved?.id || String(saved.id) !== productId) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_pitchprint_saved_a_different_creator_product_6a236c"));
  }
  if (String(saved.pitchprintProjectId || "").trim() !== expectedProjectId) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_the_latest_pitchprint_project_was_not_persisted_for_d78fb7"));
  }
  return saved;
}

export async function completeCreatorFinalSubmission({
  creatorProductId,
  savePayload,
  saveProject = saveCreatorProductPitchPrintProject,
  submitProduct = submitCreatorProductForReview,
  reloadProduct = requestCurrentCreatorProduct,
}) {
  const productId = String(creatorProductId || "").trim();
  const saved = await saveCreatorFinalProject({
    creatorProductId: productId,
    savePayload,
    saveProject,
  });

  const submitted = await submitProduct(productId, {
    creatorContentOptIn: saved.creatorContentOptIn !== false,
    creatorContentTags: Array.isArray(saved.creatorContentTags) ? saved.creatorContentTags : [],
  });
  if (
    !submitted?.id ||
    String(submitted.id) !== productId ||
    String(submitted.status || "").toUpperCase() !== "PENDING"
  ) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_creator_product_submission_did_not_reach_pending_review_043e05"));
  }

  let reloaded = null;
  try {
    reloaded = await reloadProduct(productId);
  } catch {
    // The authenticated submit response already confirms the database update.
    // Keep the returned PENDING product visible and let a later dashboard load
    // retry the complete list refresh instead of presenting a false failure.
  }
  const reloadedProduct = reloaded?.product;
  const refreshConfirmed = Boolean(
    reloadedProduct?.id &&
    String(reloadedProduct.id) === productId &&
    String(reloadedProduct.status || "").toUpperCase() === "PENDING"
  );
  const confirmed = refreshConfirmed ? reloadedProduct : submitted;

  return {
    saved,
    submitted,
    product: confirmed,
    products: Array.isArray(reloaded?.products) ? reloaded.products : [confirmed],
    refreshConfirmed,
  };
}

async function updateCreatorProductDetails(productId, payload) {
  const response = await fetch(`${CREATOR_PRODUCTS_ENDPOINT}/${encodeURIComponent(productId)}`, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ action: "update-details", ...payload }),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) {
    const error = new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_design_details_could_not_be_updated_b15464"));
    error.code = body?.error?.code || "";
    throw error;
  }
  return body.data?.product;
}

async function performCreatorProductAction(productId, action) {
  const response = await fetch(`${CREATOR_PRODUCTS_ENDPOINT}/${encodeURIComponent(productId)}`, {
    method: "POST",
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ action }),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body?.ok) {
    const error = new Error(body?.error?.message || dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_design_action_could_not_be_completed_81ebd7"));
    error.code = body?.error?.code || "";
    throw error;
  }
  return body.data;
}

function showProfileImage(image, imageUrl, alt) {
  if (!image || !imageUrl?.startsWith("https://")) return false;
  image.src = imageUrl;
  image.alt = alt;
  image.hidden = false;
  return true;
}

function clearProfilePhoto(root) {
  root
    .querySelectorAll(
      "[data-dashboard-image], [data-dashboard-account-image], [data-profile-modal-avatar-image], [data-profile-modal-sidebar-image]",
    )
    .forEach((image) => {
      image.removeAttribute("src");
      image.alt = dashboardTranslate("creator_dashboard_extended.profile_editor_creator_profile_picture_29189e");
      image.hidden = true;
    });
  root
    .querySelectorAll(
      "[data-dashboard-avatar-fallback], [data-profile-modal-avatar-initials], [data-profile-modal-sidebar-initials]",
    )
    .forEach((fallback) => {
      fallback.hidden = false;
    });
}

function dashboardState(root) {
  root.__customHouseDashboardState = root.__customHouseDashboardState || {
    creatorProducts: [],
    baseProducts: [],
    actionLoading: new Set(),
    designFilter: "ACTIVE",
    designSearch: "",
    designSort: "updated",
    creatorView: null,
  };
  return root.__customHouseDashboardState;
}

function customhouseModalRoot() {
  let modalRoot = document.getElementById("customhouse-modal-root");
  if (!modalRoot) {
    modalRoot = document.createElement("div");
    modalRoot.id = "customhouse-modal-root";
    modalRoot.dataset.customhouseModalRoot = "true";
    document.body.append(modalRoot);
  } else if (modalRoot.parentElement !== document.body) {
    document.body.append(modalRoot);
  }
  return modalRoot;
}

function portalDashboardModals(root) {
  const modalRoot = customhouseModalRoot();
  root.__customHouseModalRoot = modalRoot;
  [
    "[data-dashboard-profile-modal]",
    "[data-dashboard-review-modal]",
    "[data-dashboard-submit-feedback-modal]",
    "[data-dashboard-details-modal]",
    "[data-dashboard-action-modal]",
    "[data-dashboard-payout-method-modal]",
  ].forEach((selector) => {
    const modal = root.querySelector(selector);
    if (modal && modal.parentElement !== modalRoot) modalRoot.append(modal);
  });
}

function dashboardModalQuery(root, selector) {
  return root.__customHouseModalRoot?.querySelector(selector) || root.querySelector(selector);
}

function dashboardModalQueryAll(root, selector) {
  return [
    ...root.querySelectorAll(selector),
    ...(root.__customHouseModalRoot?.querySelectorAll(selector) || []),
  ];
}

function setActionLoading(button, label, { disable = true } = {}) {
  if (!button) return () => {};
  if (!button.dataset.customhouseActionLabel) {
    button.dataset.customhouseActionLabel = button.textContent || "";
  }
  const original = button.dataset.customhouseActionLabel;
  const wasDisabled = button.disabled;
  if (disable) button.disabled = true;
  button.textContent = label;
  return () => {
    if (disable) button.disabled = wasDisabled;
    button.textContent = original;
  };
}

function showCreatorToast(root, message, error = false) {
  const target = root.querySelector("[data-dashboard-creator-products-message]") ||
    root.querySelector("[data-dashboard-message]");
  if (!target) return;
  target.dataset.persist = "true";
  target.textContent = message;
  target.classList.toggle("customhouse-error", Boolean(error));
  window.setTimeout(() => {
    target.dataset.persist = "false";
    if (!error && target.textContent === message) target.textContent = "";
  }, 2800);
}

function showCreatorPrintingMethodError(root, card) {
  const target = card?.querySelector("[data-base-product-method-error]");
  if (!target) {
    showCreatorToast(
      root,
      dashboardTranslate("creator_dashboard_extended.base_products_and_submission_please_select_a_printing_method_before_you_start_456ea7"),
      true,
    );
    const toastTarget = root.querySelector("[data-dashboard-creator-products-message]") ||
      root.querySelector("[data-dashboard-message]");
    if (toastTarget) toastTarget.dataset.dashboardMessageKey = "printing-method-required";
    return;
  }
  target.textContent = dashboardTranslate("creator_dashboard_extended.base_products_and_submission_please_select_a_printing_method_before_you_start_456ea7");
  target.hidden = false;
}

function clearCreatorPrintingMethodError(root, card) {
  const targets = card
    ? [card.querySelector("[data-base-product-method-error]")]
    : [...root.querySelectorAll("[data-base-product-method-error]")];
  targets.filter(Boolean).forEach((target) => {
    target.textContent = "";
    target.hidden = true;
  });

  const legacyTarget = root.querySelector("[data-dashboard-creator-products-message]") ||
    root.querySelector("[data-dashboard-message]");
  if (!legacyTarget || legacyTarget.dataset.dashboardMessageKey !== "printing-method-required") return;
  legacyTarget.dataset.persist = "false";
  delete legacyTarget.dataset.dashboardMessageKey;
  legacyTarget.textContent = "";
  legacyTarget.classList.remove("customhouse-error");
}

export function creatorStartDesignGate(selectedProductionMethod) {
  const normalizedMethod = String(selectedProductionMethod || "").trim();
  return normalizedMethod
    ? {
        allowed: true,
        error: "",
        selectedProductionMethod: normalizedMethod,
      }
    : {
        allowed: false,
        error: CREATOR_PRINTING_METHOD_REQUIRED_MESSAGE,
        selectedProductionMethod: "",
      };
}

function goToMyProductsTab(root) {
  activateDashboardTab(root, "my-products");
  setDashboardMobileNav(root, false);
  root.querySelector(".customhouse-dashboard-main")?.scrollIntoView({
    block: "start",
    behavior: "smooth",
  });
}

function closeSubmitFeedbackModal(root) {
  const modal = dashboardModalQuery(root, "[data-dashboard-submit-feedback-modal]");
  if (modal) modal.hidden = true;
  root.__customHouseSubmitFeedbackSuccess = false;
}

function openSubmitFeedbackModal(root, { success = true, message = "" } = {}) {
  const modal = dashboardModalQuery(root, "[data-dashboard-submit-feedback-modal]");
  if (!modal) {
    showCreatorToast(
      root,
      message || (success ? dashboardTranslate("creator_dashboard_extended.base_products_and_submission_submitted_for_review_5a61d4") : dashboardTranslate("creator_dashboard_extended.base_products_and_submission_creator_product_could_not_be_submitted_4d9746")),
      !success,
    );
    if (success) goToMyProductsTab(root);
    return;
  }
  root.__customHouseSubmitFeedbackSuccess = Boolean(success);
  modal.classList.toggle("ch-submit-feedback-modal--success", Boolean(success));
  modal.classList.toggle("ch-submit-feedback-modal--error", !success);
  const icon = modal.querySelector("[data-dashboard-submit-feedback-icon]");
  const title = modal.querySelector("[data-dashboard-submit-feedback-title]");
  const description = modal.querySelector("[data-dashboard-submit-feedback-description]");
  const primary = modal.querySelector("[data-dashboard-submit-feedback-primary]");
  if (icon) icon.textContent = success ? "check_circle" : "error";
  if (title) title.textContent = success ? dashboardTranslate("creator_dashboard_extended.base_products_and_submission_design_submitted_for_review_5fb815") : dashboardTranslate("creator_dashboard_extended.base_products_and_submission_submission_could_not_be_completed_b54195");
  if (description) {
    description.textContent = message || (
      success
        ? dashboardTranslate("creator_dashboard_extended.base_products_and_submission_your_design_is_now_in_my_products_with_364539")
        : dashboardTranslate("creator_dashboard_extended.base_products_and_submission_please_check_your_design_details_and_try_again_68cf58")
    );
  }
  if (primary) primary.textContent = success ? dashboardTranslate("creator_dashboard_extended.base_products_and_submission_view_my_products_bdbdc9") : dashboardTranslate("creator_dashboard_extended.base_products_and_submission_try_again_4cb3c9");
  if (success) goToMyProductsTab(root);
  modal.hidden = false;
  window.setTimeout(() => primary?.focus(), 0);
}

function bindSubmitFeedbackModal(root) {
  if (root.__customHouseSubmitFeedbackBound) return;
  root.__customHouseSubmitFeedbackBound = true;
  dashboardModalQueryAll(root, "[data-dashboard-submit-feedback-close]").forEach((button) => {
    button.addEventListener("click", () => closeSubmitFeedbackModal(root));
  });
  dashboardModalQuery(root, "[data-dashboard-submit-feedback-primary]")?.addEventListener("click", () => {
    if (root.__customHouseSubmitFeedbackSuccess) goToMyProductsTab(root);
    closeSubmitFeedbackModal(root);
  });
  document.addEventListener("keydown", (event) => {
    const modal = dashboardModalQuery(root, "[data-dashboard-submit-feedback-modal]");
    if (event.key === "Escape" && modal && !modal.hidden) closeSubmitFeedbackModal(root);
  });
}

function updateCreatorProductInState(root, product) {
  if (!product?.id) return;
  const state = dashboardState(root);
  const products = state.creatorProducts || [];
  const index = products.findIndex((item) => item.id === product.id);
  state.creatorProducts =
    index >= 0
      ? products.map((item) => (item.id === product.id ? { ...item, ...product } : item))
      : [product, ...products];
  root.__customHouseCreatorProducts = state.creatorProducts;
  const profile = root.querySelector("[data-dashboard-profile]");
  renderCreatorProducts(
    profile?.querySelector("[data-dashboard-creator-products]"),
    profile?.querySelector("[data-dashboard-creator-products-empty]"),
    state.creatorProducts,
  );
  renderRecentSubmissionsFromProducts(root, state.creatorProducts);
  renderCreatorNotifications(root);
}

function removeCreatorProductFromState(root, productId) {
  const state = dashboardState(root);
  state.creatorProducts = (state.creatorProducts || []).filter(
    (item) => item.id !== productId,
  );
  root.__customHouseCreatorProducts = state.creatorProducts;
  const profile = root.querySelector("[data-dashboard-profile]");
  renderCreatorProducts(
    profile?.querySelector("[data-dashboard-creator-products]"),
    profile?.querySelector("[data-dashboard-creator-products-empty]"),
    state.creatorProducts,
  );
  renderRecentSubmissionsFromProducts(root, state.creatorProducts);
  renderCreatorNotifications(root);
}

function creatorProductById(root, productId) {
  return (dashboardState(root).creatorProducts || []).find(
    (item) => item.id === productId,
  );
}

export function renderBaseProducts(root, products) {
  const wrap = root.querySelector("[data-dashboard-base-products]");
  if (!wrap) return;
  dashboardState(root).baseProducts = products;
  wrap.replaceChildren();
  if (!products.length) {
    const empty = document.createElement("p");
    empty.className = "customhouse-dashboard-empty";
    empty.textContent = dashboardTranslate("creator_dashboard_extended.base_products_and_submission_no_eligible_base_products_are_configured_yet_75c864");
    wrap.append(empty);
    return;
  }
  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "customhouse-base-product-card ch-design-card ch-design-card--base";

    const top = document.createElement("div");
    top.className = "ch-design-card__top";
    const media = document.createElement("figure");
    media.className = "ch-design-card__preview";
    if (product.imageUrl?.startsWith("https://")) {
      const image = document.createElement("img");
      image.src = product.imageUrl;
      image.alt = "";
      image.loading = "lazy";
      media.append(image);
    } else {
      const fallback = document.createElement("span");
      fallback.textContent = dashboardTranslate("creator_dashboard_extended.base_products_and_submission_product_image_127aef");
      media.append(fallback);
    }
    top.append(media);

    const copy = document.createElement("div");
    copy.className = "ch-design-card__body customhouse-base-product-card__body";
    const title = document.createElement("strong");
    title.className = "ch-design-card__title";
    title.textContent = product.title || dashboardTranslate("creator_dashboard_extended.base_products_and_submission_base_product_ba0721");
    copy.append(title);
    const seenMethods = new Set();
    const methods = (Array.isArray(product.productionMethods)
      ? product.productionMethods
      : []
    ).filter((method) => {
      const id = String(method?.id || "").trim();
      const label = String(method?.label || "").trim();
      if (!id || !label || seenMethods.has(id)) return false;
      seenMethods.add(id);
      return true;
    });
    const setup = document.createElement("div");
    setup.className = "customhouse-base-product-card__setup";
    const methodLabel = document.createElement("label");
    methodLabel.textContent = dashboardTranslate("creator_dashboard_extended.base_products_and_submission_printing_method_fa601d");
    const methodSelect = document.createElement("select");
    methodSelect.dataset.baseProductMethod = product.id || "";
    methodSelect.append(new Option(dashboardTranslate("creator_dashboard_extended.base_products_and_submission_choose_one_method_2b42bc"), ""));
    methods.forEach((method) => {
      methodSelect.append(new Option(method.label, method.id));
    });
    methodSelect.addEventListener("change", () => {
      if (creatorStartDesignGate(methodSelect.value).allowed) {
        clearCreatorPrintingMethodError(root, card);
      }
    });
    methodLabel.append(methodSelect);
    setup.append(methodLabel);
    if (!methods.length) {
      const emptyMethods = document.createElement("p");
      emptyMethods.className = "customhouse-base-product-card__method-empty";
      emptyMethods.textContent =
        dashboardTranslate("creator_dashboard_extended.base_products_and_submission_no_printing_methods_are_currently_available_for_this_04e61f");
      setup.append(emptyMethods);
    }
    copy.append(setup);

    const actions = document.createElement("div");
    actions.className = "ch-design-card__actions";
    const methodError = document.createElement("p");
    methodError.className = "customhouse-base-product-card__method-error";
    methodError.dataset.baseProductMethodError = product.id || "";
    methodError.setAttribute("role", "alert");
    methodError.setAttribute("aria-live", "polite");
    methodError.hidden = true;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ch-design-card__button ch-design-card__button--primary";
    button.dataset.baseProductStart = product.id || "";
    button.dataset.chStartDesignVersion = CUSTOMHOUSE_START_DESIGN_CLICK_VALIDATION_V3;
    button.textContent = dashboardTranslate("creator_dashboard_extended.base_products_and_submission_start_design_d1dfc8");
    actions.append(methodError, button);

    card.append(top, copy, actions);
    wrap.append(card);
  });
}

function projectPreviewUrls(product) {
  if (Array.isArray(product.previewUrls)) return product.previewUrls;
  try {
    const parsed = JSON.parse(product.previewUrls || "[]");
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function creatorProductPreviewUrl(product) {
  const previews = projectPreviewUrls(product);
  return (
    (product.previewUrl?.startsWith("https://") && product.previewUrl) ||
    previews.find((url) => url.startsWith("https://")) ||
    (product.baseProductImageUrl?.startsWith("https://") && product.baseProductImageUrl) ||
    null
  );
}

export function creatorProductHasCompletedDesign(product) {
  const previews = projectPreviewUrls(product);
  const setup = creatorSetupForProduct(product);
  const hasDesignPreview = Boolean(
    product?.previewUrl?.startsWith("https://") ||
      previews.some((url) => url.startsWith("https://")),
  );
  return Boolean(
    product?.pitchprintProjectId &&
      hasDesignPreview &&
      creatorProductProductionMethod(product) &&
      activeCreatorColor(setup) &&
      Number(setup?.placementCount) > 0 &&
      setup?.copyrightAccepted === true,
  );
}

function designFilterLabel(filter) {
  return {
    ACTIVE: dashboardTranslate("creator_dashboard_extended.products_active_57dc09"),
    ALL: dashboardTranslate("creator_dashboard_extended.products_all_91219b"),
    DRAFT: dashboardTranslate("creator_dashboard_extended.products_drafts_d9205f"),
    PENDING: dashboardTranslate("creator_dashboard.status_pending"),
    REJECTED: dashboardTranslate("creator_dashboard_extended.account_needs_changes_9a95fc"),
    PUBLISHED: dashboardTranslate("creator_dashboard.status_published"),
    ARCHIVED: dashboardTranslate("creator_dashboard.status_archived"),
  }[filter] || dashboardTranslate("creator_dashboard_extended.products_all_91219b");
}

function filterCreatorProducts(products, state) {
  const query = String(state.designSearch || "").trim().toLowerCase();
  return products
    .filter((product) => {
      const status = String(product.status || "DRAFT").toUpperCase();
      return (
        state.designFilter === "ALL" ||
        (state.designFilter === "ACTIVE" && status !== "ARCHIVED") ||
        status === state.designFilter
      );
    })
    .filter((product) => {
      if (!query) return true;
      return [
        product.title,
        product.description,
        product.baseProductTitle,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);
    })
    .sort((a, b) => {
      const sort = state.designSort || "updated";
      const updatedA = new Date(a.updatedAt || a.createdAt || 0).getTime();
      const updatedB = new Date(b.updatedAt || b.createdAt || 0).getTime();
      const createdA = new Date(a.createdAt || 0).getTime();
      const createdB = new Date(b.createdAt || 0).getTime();
      const publishedA = new Date(a.publishedAt || 0).getTime();
      const publishedB = new Date(b.publishedAt || 0).getTime();
      if (sort === "newest") return createdB - createdA;
      if (sort === "oldest") return createdA - createdB;
      if (sort === "published") return publishedB - publishedA || updatedB - updatedA;
      return updatedB - updatedA;
    });
}

function renderDesignFilters(root, products) {
  const wrap = root?.querySelector("[data-dashboard-design-filters]");
  if (!wrap) return;
  const state = dashboardState(root);
  const counts = products.reduce(
    (memo, product) => {
      const status = String(product.status || "DRAFT").toUpperCase();
      memo.ALL += 1;
      memo[status] = (memo[status] || 0) + 1;
      return memo;
    },
    { ACTIVE: 0, ALL: 0, DRAFT: 0, PENDING: 0, REJECTED: 0, PUBLISHED: 0, ARCHIVED: 0 },
  );
  counts.ACTIVE = counts.ALL - counts.ARCHIVED;
  wrap.replaceChildren();
  ["ACTIVE", "DRAFT", "PENDING", "REJECTED", "PUBLISHED", "ARCHIVED", "ALL"].forEach((filter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.designFilter = filter;
    button.className = "ch-designs__filter";
    button.setAttribute("aria-pressed", String(state.designFilter === filter));
    button.textContent = `${designFilterLabel(filter)} ${counts[filter] || 0}`;
    wrap.append(button);
  });
}

function designRelativeDate(product) {
  const value = product.updatedAt || product.submittedAt || product.publishedAt || product.createdAt;
  if (!value) return dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_updated_recently_0c6177");
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_updated_recently_0c6177");
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return dashboardTranslate("creator_dashboard_extended.products_updated_just_now_5416c4");
  if (minutes < 60) return dashboardTranslate("creator_dashboard_extended.products_updated_value_min_ago_94afd4", { dynamic: minutes });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return dashboardTranslate("creator_dashboard_extended.products_updated_value_hr_ago_484170", { dynamic: hours });
  const days = Math.floor(hours / 24);
  if (days < 7) {
    return days === 1
      ? dashboardTranslate("creator_dashboard.updated_day_ago")
      : dashboardTranslate("creator_dashboard.updated_days_ago", { count: days });
  }
  return dashboardTranslate("creator_dashboard_extended.products_updated_value_60732f", { dynamic: formatDate(value) });
}

function addDesignButton(parent, label, dataset, variant = "") {
  const button = document.createElement("button");
  button.type = "button";
  Object.entries(dataset).forEach(([key, value]) => {
    button.dataset[key] = value;
  });
  button.className = variant ? `ch-design-card__button ${variant}` : "ch-design-card__button";
  button.textContent = label;
  parent.append(button);
  return button;
}

function addDesignLink(parent, label, href) {
  const link = document.createElement("a");
  link.className = "ch-design-card__button";
  link.href = href;
  link.textContent = label;
  parent.append(link);
  return link;
}

function addMenuAction(menu, label, action, productId, destructive = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.designMenuAction = action;
  button.dataset.creatorProductId = productId;
  button.className = destructive ? "ch-design-menu__item ch-design-menu__item--danger" : "ch-design-menu__item";
  button.setAttribute("role", "menuitem");
  button.textContent = label;
  menu.append(button);
}

function renderCreatorProducts(list, empty, products) {
  if (!list || !empty) return;
  const root = list.closest("[data-customhouse-dashboard]");
  if (root) {
    dashboardState(root).creatorProducts = products;
    root.__customHouseCreatorProducts = products;
  }
  const state = root ? dashboardState(root) : { designFilter: "ACTIVE", designSearch: "", designSort: "updated" };
  if (root) renderDesignFilters(root, products);
  list.replaceChildren();
  const visibleProducts = filterCreatorProducts(products, state);
  empty.hidden = products.length > 0;
  const headerCreateButton = root?.querySelector("[data-dashboard-my-products-create]");
  if (headerCreateButton) headerCreateButton.hidden = products.length === 0;
  if (products.length > 0 && !visibleProducts.length) {
    const item = document.createElement("li");
    item.className = "ch-designs__empty-result";
    const title = document.createElement("strong");
    const copy = document.createElement("p");
    const clear = document.createElement("button");
    title.textContent = state.designSearch
      ? dashboardTranslate("creator_dashboard_extended.products_no_designs_match_value_cdb593", { dynamic: state.designSearch })
      : dashboardTranslate("creator_dashboard_extended.products_no_value_designs_yet_f97f5f", { dynamic: designFilterLabel(state.designFilter).toLowerCase() });
    copy.textContent = state.designSearch
      ? dashboardTranslate("creator_dashboard_extended.products_try_a_different_title_description_or_base_product_01fd04")
      : dashboardTranslate("creator_dashboard_extended.products_your_designs_will_appear_here_when_they_reach_ccc898");
    clear.type = "button";
    clear.dataset.designClearSearch = "true";
    clear.textContent = state.designSearch ? dashboardTranslate("creator_dashboard_extended.products_clear_search_84d269") : dashboardTranslate("creator_dashboard_extended.products_show_all_521a02");
    item.append(title, copy, clear);
    list.append(item);
    return;
  }
  visibleProducts.forEach((product) => {
    const item = document.createElement("li");
    item.className = "ch-design-card";
    item.dataset.creatorProductCard = product.id;

    const top = document.createElement("div");
    top.className = "ch-design-card__top";
    const media = document.createElement("figure");
    media.className = "ch-design-card__preview";
    const imageUrl = creatorProductPreviewUrl(product);
    if (imageUrl) {
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = "";
      image.loading = "lazy";
      media.append(image);
    } else {
      const fallback = document.createElement("span");
      fallback.textContent = dashboardTranslate("creator_dashboard_extended.design_review_preview_unavailable_a868ce");
      media.append(fallback);
    }
    const menuWrap = document.createElement("div");
    menuWrap.className = "ch-design-menu";
    const menuButton = document.createElement("button");
    menuButton.type = "button";
    menuButton.className = "ch-design-menu__button";
    menuButton.dataset.designMenuToggle = product.id;
    menuButton.setAttribute("aria-label", dashboardTranslate("creator_dashboard_extended.products_design_actions_fdeed5"));
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-haspopup", "menu");
    const menuIcon = document.createElement("span");
    menuIcon.className = "material-symbols-outlined notranslate";
    menuIcon.setAttribute("translate", "no");
    menuIcon.setAttribute("aria-hidden", "true");
    menuIcon.textContent = "more_horiz";
    menuButton.append(menuIcon);
    const menu = document.createElement("div");
    menu.className = "ch-design-menu__panel";
    menu.dataset.designMenu = product.id;
    menu.setAttribute("role", "menu");
    menu.hidden = true;
    const statusValue = String(product.status || "DRAFT").toUpperCase();
    if (statusValue === "PENDING") {
      addMenuAction(menu, dashboardTranslate("creator_dashboard.view_details"), "details", product.id);
      addMenuAction(menu, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_withdraw_to_draft_ef711c"), "withdraw", product.id);
    } else {
      if (statusValue !== "PUBLISHED") {
        addMenuAction(menu, dashboardTranslate("creator_dashboard.edit_details"), "details", product.id);
      }
      if (statusValue === "DRAFT" && creatorProductHasCompletedDesign(product)) {
        addMenuAction(menu, dashboardTranslate("creator_dashboard.submit_for_review"), "submit", product.id);
      } else if (statusValue === "REJECTED") {
        addMenuAction(menu, dashboardTranslate("creator_dashboard.resubmit_for_review"), "submit", product.id);
      }
      if (["DRAFT", "REJECTED"].includes(statusValue)) {
        addMenuAction(menu, dashboardTranslate("creator_dashboard_extended.design_actions_delete_design_6420fd"), "delete", product.id, true);
      } else if (statusValue === "PUBLISHED") {
        addMenuAction(menu, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_archive_design_e7f274"), "archive", product.id, true);
      } else if (statusValue === "ARCHIVED") {
        addMenuAction(menu, dashboardTranslate("creator_dashboard_extended.design_actions_delete_design_6420fd"), "delete", product.id, true);
      }
    }
    menuWrap.append(menuButton, menu);
    top.append(media, menuWrap);

    const body = document.createElement("div");
    body.className = "ch-design-card__body";
    const status = document.createElement("span");
    status.className = `customhouse-status-badge customhouse-status-badge--${String(
      product.status || "draft",
    ).toLowerCase()}`;
    status.textContent = creatorProductStatusLabel(product.status);
    const title = document.createElement("strong");
    title.className = "ch-design-card__title";
    title.title = product.title || product.baseProductTitle || dashboardTranslate("creator_dashboard_extended.overview_and_referrals_untitled_design_a42f77");
    title.textContent = product.title || product.baseProductTitle || dashboardTranslate("creator_dashboard_extended.overview_and_referrals_untitled_design_a42f77");
    const description = document.createElement("p");
    description.className = "ch-design-card__description";
    description.textContent = product.description || dashboardTranslate("creator_dashboard_extended.products_no_description_yet_c30897");
    const base = document.createElement("small");
    base.className = "ch-design-card__meta";
    base.textContent = dashboardTranslate("creator_dashboard_extended.products_base_product_value_e24bdc", {
      dynamic: product.baseProductTitle || dashboardTranslate("creator_dashboard.base_product"),
    });
    const date = document.createElement("span");
    date.className = "ch-design-card__meta";
    date.textContent = designRelativeDate(product);
    body.append(status, title, description, base, date);
    if (statusValue === "REJECTED") {
      const reason = document.createElement("p");
      reason.className = "ch-design-card__reason";
      reason.textContent = product.rejectionReason || dashboardTranslate("creator_dashboard_extended.products_changes_requested_by_review_454779");
      body.append(reason);
    }

    const actions = document.createElement("div");
    actions.className = "ch-design-card__actions";
    const addDesignAction = (label) => {
      addDesignButton(actions, label, { creatorProductDesign: product.id }, "ch-design-card__button--primary");
    };
    if (statusValue === "DRAFT") {
      addDesignAction(dashboardTranslate("creator_dashboard.continue_design"));
      if (creatorProductHasCompletedDesign(product)) {
        addDesignButton(
          actions,
          dashboardTranslate("creator_dashboard.submit_for_review"),
          { designDirectAction: "review", creatorProductId: product.id },
          "ch-design-card__button--primary",
        );
      }
    } else if (statusValue === "REJECTED") {
      addDesignAction(dashboardTranslate("creator_dashboard_extended.overview_and_referrals_edit_design_e3a8af"));
      addDesignButton(
        actions,
        dashboardTranslate("creator_dashboard.resubmit_for_review"),
        { designDirectAction: "review", creatorProductId: product.id },
        "ch-design-card__button--primary",
      );
    } else if (statusValue === "PENDING") {
      const pending = document.createElement("span");
      pending.className = "ch-design-card__locked-action";
      pending.textContent = dashboardTranslate("creator_dashboard_extended.account_pending_review_887099");
      actions.append(pending);
    } else if (statusValue === "PUBLISHED") {
      addDesignButton(
        actions,
        dashboardTranslate("creator_dashboard.edit_details"),
        { designMenuAction: "details", creatorProductId: product.id },
      );
      addDesignLink(
        actions,
        dashboardTranslate("creator_dashboard.view_collection"),
        product.collectionUrl || `/apps/customhouse/creator/${encodeURIComponent(product.creatorHandle || "")}`,
      );
    } else if (statusValue === "ARCHIVED") {
      addDesignButton(actions, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_restore_to_draft_f2eddc"), { designDirectAction: "restore-to-draft", creatorProductId: product.id });
    }

    item.append(top, body, actions);
    list.append(item);
  });
}

async function refreshCreatorProducts(profile) {
  const list = profile.querySelector("[data-dashboard-creator-products]");
  const empty = profile.querySelector("[data-dashboard-creator-products-empty]");
  const message = profile.querySelector("[data-dashboard-creator-products-message]");
  if (!list || list.dataset.refreshing === "true") return;
  list.dataset.refreshing = "true";
  try {
    const products = await requestCreatorProducts();
    const root = profile.closest("[data-customhouse-dashboard]");
    if (root) {
      dashboardState(root).creatorProducts = products;
      root.__customHouseCreatorProducts = products;
    }
    renderCreatorProducts(list, empty, products);
    renderRecentSubmissionsFromProducts(root, products);
    if (root) renderCreatorNotifications(root);
    if (message && message.dataset.persist !== "true") message.textContent = "";
  } catch {
    if (message) message.textContent = dashboardTranslate("creator_dashboard_extended.products_creator_products_could_not_be_loaded_39d1fc");
  } finally {
    list.dataset.refreshing = "false";
  }
}

async function refreshCreatorBaseProducts(root) {
  const wrap = root.querySelector("[data-dashboard-base-products]");
  if (!wrap || wrap.dataset.refreshing === "true") return;
  wrap.dataset.refreshing = "true";
  try {
    const products = await requestCreatorBaseProducts();
    dashboardState(root).baseProducts = products;
    renderBaseProducts(root, products);
  } catch {
    wrap.textContent = dashboardTranslate("creator_dashboard_extended.products_eligible_base_products_could_not_be_loaded_868a24");
  } finally {
    wrap.dataset.refreshing = "false";
  }
}

function cleanPitchPrintRuntimeProjectId(value) {
  const projectId = String(value || "").trim();
  if (!projectId || /^(undefined|null)$/i.test(projectId)) return "";
  if (/^gid:\/\//i.test(projectId) || /^https?:\/\//i.test(projectId)) return "";
  return /^[A-Za-z0-9][A-Za-z0-9_.:-]{2,200}$/.test(projectId)
    ? projectId
    : "";
}

function firstPitchPrintRuntimeProjectId(...values) {
  for (const value of values) {
    const projectId = cleanPitchPrintRuntimeProjectId(value);
    if (projectId) return projectId;
  }
  return "";
}

function canonicalPitchPrintPreviewUrls(source) {
  const urls = (Array.isArray(source) ? source : [])
    .filter((value) => typeof value === "string")
    .map((value) => value.trim())
    .filter((value) => value.startsWith("https://"));
  return [...new Set(urls)];
}

function canonicalCreatorSidePreviews(source) {
  if (!Array.isArray(source)) return [];
  return source
    .map((value, index) => {
      if (typeof value === "string") {
        const url = value.trim();
        return url.startsWith("https://")
          ? { side: dashboardTranslate("creator_dashboard_extended.design_tool_saved_view_value_726bb1", { dynamic: index + 1 }), url, hasArtwork: true }
          : null;
      }
      if (!value || typeof value !== "object" || Array.isArray(value)) return null;
      const url = String(value.url || value.previewUrl || value.src || "").trim();
      if (!url.startsWith("https://")) return null;
      return {
        side: String(value.side || value.name || value.label || dashboardTranslate("creator_dashboard_extended.design_tool_saved_view_value_726bb1", { dynamic: index + 1 })).trim(),
        url,
        hasArtwork: value.hasArtwork !== false,
      };
    })
    .filter(Boolean)
    .slice(0, 10);
}

function normalizedCreatorArtworkType(value) {
  const normalized = String(value || "").trim().toUpperCase();
  if (normalized === "IMAGE_LOGO") return "IMAGE_OR_LOGO";
  return ["TEXT_ONLY", "IMAGE_OR_LOGO"].includes(normalized) ? normalized : "";
}

function creatorColorValue(value) {
  if (typeof value === "string") return value.trim();
  if (!value || typeof value !== "object") return "";
  return creatorColorValue(
    value.value ||
      value.optionValue ||
      value.colorName ||
      value.name ||
      value.label ||
      value.color,
  );
}

function creatorColorFromOptions(options) {
  if (!Array.isArray(options)) return "";
  const option = options.find((item) =>
    /^(color|colour|farg|färg)$/i.test(String(item?.name || item?.label || "").trim()),
  );
  return creatorColorValue(option?.value || option?.optionValue || option);
}

function activeCreatorColor(setup) {
  const variants = [
    setup?.activeVariant,
    setup?.selectedVariant,
    setup?.variant,
    setup?.productVariant,
  ];
  return [
    setup?.activeColor,
    setup?.selectedColor,
    setup?.selectedColorDetail,
    setup?.productColor,
    setup?.selectedProductColor,
    setup?.colorName,
    setup?.color,
    setup?.fixedColor,
    ...variants.map((variant) => creatorColorFromOptions(variant?.selectedOptions)),
    creatorColorFromOptions(setup?.selectedOptions),
  ].map(creatorColorValue).find(Boolean) || "";
}

function creatorArtworkSubtypeFromSetup(setup) {
  const counts = setup?.artworkSummary || setup?.artworkObjectCounts || setup?.objectCounts;
  const countedText = Number(counts?.text || 0);
  const countedImages = Number(counts?.image || 0);
  const countedUnknown = Number(counts?.unknown || 0);
  if (Number.isFinite(countedImages) && countedImages > 0) return "IMAGE_OR_LOGO";
  if (
    Number.isFinite(countedText) &&
    countedText > 0 &&
    (!Number.isFinite(countedUnknown) || countedUnknown === 0)
  ) {
    return "TEXT_ONLY";
  }

  const objects = [
    setup?.artworkObjects,
    setup?.objects,
    setup?.elements,
  ].find(Array.isArray);
  if (!objects?.length) {
    return normalizedCreatorArtworkType(
      setup?.embroiderySubtype || setup?.artworkType,
    );
  }
  let hasText = false;
  let hasUnknown = false;
  for (const object of objects) {
    if (!object || typeof object !== "object" || Array.isArray(object)) {
      hasUnknown = true;
      continue;
    }
    if (
      object.visible === false ||
      object.printable === false ||
      object.excludeFromPrint === true ||
      object.hidden === true ||
      object.isBlank === true
    ) {
      continue;
    }
    const kind = String(
      object.type ||
        object.kind ||
        object.objectType ||
        object.className ||
        object._type ||
        "",
    ).trim().toLowerCase();
    if (/image|photo|logo|bitmap|raster|svg|vector/.test(kind)) {
      return "IMAGE_OR_LOGO";
    }
    if (/text|textbox|i-text|itext|richtext/.test(kind)) {
      hasText = true;
    } else {
      hasUnknown = true;
    }
  }
  return hasText && !hasUnknown ? "TEXT_ONLY" : "";
}

function creatorColorPreviewMismatch(setup) {
  const selectedColor = activeCreatorColor(setup);
  const previewColor = creatorColorValue(
    setup?.previewColor || setup?.renderedPreviewColor,
  );
  return Boolean(
    selectedColor &&
      previewColor &&
      selectedColor.toLowerCase() !== previewColor.toLowerCase(),
  );
}

export function normalizePitchPrintSaveEvent(value, options = {}) {
  const data = value?.data && typeof value.data === "object" ? value.data : value;
  const project = data?.project && typeof data.project === "object" ? data.project : {};
  const allowGenericIds = options.allowGenericIds !== false;
  const projectId = firstPitchPrintRuntimeProjectId(
    data?.projectId,
    data?.project_id,
    data?.creatorProjectId,
    data?.creator_project_id,
    project?.projectId,
    project?.project_id,
    project?._id,
    project?.id,
    ...(allowGenericIds ? [data?._id, data?.id, data?.tid] : []),
  );
  const sidePreviews = canonicalCreatorSidePreviews(data?.sidePreviews);
  const previews = canonicalPitchPrintPreviewUrls(data?.previews).length
    ? canonicalPitchPrintPreviewUrls(data?.previews)
    : sidePreviews.map((preview) => preview.url);
  const numPages = Number(data?.numPages);
  return {
    projectId,
    previews,
    sidePreviews,
    previewUrl: previews[0] || "",
    source:
      typeof data?.source === "string" ||
      (data?.source && typeof data.source === "object")
        ? data.source
        : undefined,
    numPages: Number.isInteger(numPages) && numPages > 0 ? numPages : undefined,
    meta:
      data?.meta && typeof data.meta === "object" && !Array.isArray(data.meta)
        ? data.meta
        : undefined,
    designId:
      data?.designId ||
      data?.design_id ||
      project?.designId ||
      project?.design_id ||
      "",
  };
}

export function pitchPrintSaveFlags(value) {
  const data = value?.data && typeof value.data === "object" ? value.data : value;
  const project = data?.project && typeof data.project === "object" ? data.project : {};
  return {
    autoSaved: data?.autoSaved === true || project?.autoSaved === true,
    saveForLater: data?.saveForLater === true || project?.saveForLater === true,
  };
}

export function normalizeCreatorSetupEvent(value) {
  const message = value?.detail || value?.data || value || {};
  const data =
    message?.payload && typeof message.payload === "object"
      ? message.payload
      : message?.value && typeof message.value === "object"
        ? message.value
        : message;
  if (
    message?.type &&
    message.type !== "CUSTOMHOUSE_PP_CREATOR_SETUP_READY"
  ) {
    return null;
  }
  const nestedSetup =
    data?.creatorSetup &&
    typeof data.creatorSetup === "object" &&
    !Array.isArray(data.creatorSetup)
      ? data.creatorSetup
      : null;
  const outerSetup = data && typeof data === "object" ? { ...data } : {};
  delete outerSetup.creatorSetup;
  const setup = nestedSetup ? { ...nestedSetup, ...outerSetup } : outerSetup;
  const mergedActiveColor =
    activeCreatorColor(outerSetup) || activeCreatorColor(nestedSetup);
  if (mergedActiveColor) {
    setup.activeColor = mergedActiveColor;
    setup.selectedColor = mergedActiveColor;
    setup.selectedColors = [mergedActiveColor];
    setup.fixedColor = mergedActiveColor;
  }
  if (
    setup?.creatorContext !== true &&
    setup?.launchContext !== "creator_dashboard" &&
    setup?.interactionMode !== "CREATOR_DESIGN" &&
    setup?.designMode !== "creator_design" &&
    setup?.isCreatorProduct !== true &&
    setup?.flowMode !== "CREATOR_DESIGN"
  ) {
    return null;
  }
  const setupSaveEvent = normalizePitchPrintSaveEvent(setup, {
    allowGenericIds: false,
  });
  const dataSaveEvent = normalizePitchPrintSaveEvent(data, {
    allowGenericIds: false,
  });
  return {
    ...setupSaveEvent,
    projectId:
      setupSaveEvent.projectId ||
      dataSaveEvent.projectId,
    previewUrl:
      setupSaveEvent.previewUrl ||
      dataSaveEvent.previewUrl,
    previews:
      setupSaveEvent.previews?.length
        ? setupSaveEvent.previews
        : dataSaveEvent.previews,
    sidePreviews:
      setupSaveEvent.sidePreviews?.length
        ? setupSaveEvent.sidePreviews
        : dataSaveEvent.sidePreviews,
    designId:
      setupSaveEvent.designId ||
      dataSaveEvent.designId,
    source: setupSaveEvent.source || dataSaveEvent.source,
    numPages: setupSaveEvent.numPages || dataSaveEvent.numPages,
    meta: setupSaveEvent.meta || dataSaveEvent.meta,
    creatorSetup: normalizeCreatorSetupPayload(setup),
  };
}

function normalizeCreatorSetupPayload(setup) {
  const record = setup && typeof setup === "object" ? { ...setup } : {};
  const selectedColors = [];
  const selectedColorKeys = new Set();
  for (const value of Array.isArray(record.selectedColors) ? record.selectedColors : []) {
    const color = creatorColorValue(value);
    const key = color.toLowerCase();
    if (!color || selectedColorKeys.has(key)) continue;
    selectedColorKeys.add(key);
    selectedColors.push(color);
  }
  const fixedColor =
    activeCreatorColor(record) ||
    (selectedColors.length === 1 ? selectedColors[0] : "");
  const authoritativeActiveColor = creatorColorValue(
    record.activeColor ||
      record.selectedColor ||
      record.selectedColorDetail ||
      record.productColor ||
      record.selectedProductColor ||
      record.colorName ||
      record.color,
  );

  if (fixedColor) {
    record.fixedColor = fixedColor;
    record.selectedColor = fixedColor;
    record.selectedColors = authoritativeActiveColor
      ? [fixedColor]
      : [
          fixedColor,
          ...selectedColors.filter(
            (color) => color.toLowerCase() !== fixedColor.toLowerCase(),
          ),
        ];
  }
  const previewColor = creatorColorValue(
    record.previewColor || record.renderedPreviewColor,
  );
  if (previewColor) record.previewColor = previewColor;
  const embroiderySubtype = creatorArtworkSubtypeFromSetup(record);
  if (embroiderySubtype) record.embroiderySubtype = embroiderySubtype;
  else delete record.embroiderySubtype;

  record.flowMode = "CREATOR_DESIGN";
  record.interactionMode = "CREATOR_DESIGN";
  record.productOrigin = "global";
  record.baseProductOrigin = "global";
  record.designMode = "creator_design";
  record.creatorContext = true;
  record.launchContext = "creator_dashboard";
  record.isCreatorProduct = true;
  const fixedProductionMethod = String(
    record.fixedProductionMethod ||
      record.productionMethod ||
      record.selectedProductionMethod ||
      "",
  ).trim().toUpperCase();
  if (fixedProductionMethod) {
    record.selectedProductionMethod = fixedProductionMethod;
    record.productionMethod = fixedProductionMethod;
    record.fixedProductionMethod = fixedProductionMethod;
  }
  return record;
}

function parseCustomHouseArray(value) {
  if (Array.isArray(value)) return value;
  if (typeof value !== "string") return [];
  try {
    const parsed = JSON.parse(value || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function pitchPrintProductVariants(product) {
  return parseCustomHouseArray(
    product?.baseProductVariants ||
      product?.variants ||
      product?.baseProductVariantsJson,
  )
    .map((variant) => ({
      id: String(variant?.id || variant?.graphqlId || ""),
      graphqlId: String(variant?.graphqlId || variant?.id || ""),
      variantId: String(variant?.variantId || variant?.cartId || variant?.numericId || ""),
      title: String(variant?.title || variant?.size || dashboardTranslate("creator_dashboard_extended.design_tool_size_0c2cb9")),
      size: String(variant?.size || variant?.title || dashboardTranslate("creator_dashboard_extended.design_tool_size_0c2cb9")),
      selectedOptions: Array.isArray(variant?.selectedOptions)
        ? variant.selectedOptions
            .map((option) => ({
              name: String(option?.name || ""),
              value: String(option?.value || ""),
            }))
            .filter((option) => option.name && option.value)
        : [],
      availableForSale: variant?.availableForSale !== false,
    }))
    .map((variant) => ({
      ...variant,
      options: variant.selectedOptions.map((option) => option.value),
    }))
    .filter((variant, index, variants) =>
      variant.variantId &&
      variant.availableForSale &&
      variants.findIndex((item) => item.variantId === variant.variantId) === index,
    );
}

function baseProductForPitchPrint(root, product) {
  return (dashboardState(root).baseProducts || []).find(
    (item) => item.id === product?.shopifyProductId,
  ) || null;
}

function parseJsonObject(value) {
  if (value && typeof value === "object" && !Array.isArray(value)) return value;
  if (typeof value !== "string") return null;
  try {
    const parsed = JSON.parse(value || "{}");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function creatorSetupForProduct(product) {
  const setup = parseJsonObject(product?.designVariantSelectionsJson);
  if (setup?.schema === "creator_design_setup_v1") return setup;
  return product?._customHouseCreatorSetup || null;
}

function normalizedCreatorProductionMethod(value) {
  const method = String(value || "").trim().toUpperCase();
  return /^[A-Z][A-Z0-9_]{1,63}$/.test(method) ? method : "";
}

export function creatorProductProductionMethod(product) {
  const setup = creatorSetupForProduct(product);
  return normalizedCreatorProductionMethod(
    setup?.productionMethod ||
      setup?.fixedProductionMethod ||
      setup?.selectedProductionMethod,
  );
}

export function chooseCreatorSetupEvent(currentEvent, candidateEvent) {
  const candidateColor = activeCreatorColor(candidateEvent?.creatorSetup);
  if (candidateColor) return candidateEvent;
  return currentEvent || null;
}

export function creatorSaveSetup(product, handoffSetup) {
  const productionMethod = creatorProductProductionMethod(product);
  if (!productionMethod) return null;
  const handoffMethod = String(
    handoffSetup?.fixedProductionMethod ||
      handoffSetup?.productionMethod ||
      handoffSetup?.selectedProductionMethod ||
      "",
  ).trim().toUpperCase();
  if (handoffMethod && handoffMethod !== productionMethod) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.design_tool_the_printing_method_returned_by_pitchprint_does_not_267cd1"));
  }
  const handoffProductId = String(handoffSetup?.creatorProductId || "").trim();
  if (handoffProductId && handoffProductId !== String(product?.id || "").trim()) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.design_tool_pitchprint_returned_a_design_for_a_different_creator_dd8334"));
  }
  const handoffArtworkTypes = [
    handoffSetup?.artworkType,
    handoffSetup?.embroiderySubtype,
  ].map(normalizedCreatorArtworkType).filter(Boolean);
  if (new Set(handoffArtworkTypes).size > 1) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.design_tool_pitchprint_returned_conflicting_embroidery_artwork_types_55ea1d"));
  }
  const setup = normalizeCreatorSetupPayload({
    ...(handoffSetup && typeof handoffSetup === "object" ? handoffSetup : {}),
    selectedProductionMethod: productionMethod,
    productionMethod,
    fixedProductionMethod: productionMethod,
  });
  if (!activeCreatorColor(setup)) return null;
  return creatorColorPreviewMismatch(setup) ? null : setup;
}

export function buildCreatorSavePayload(product, setupEvent, saveEvent) {
  if (
    setupEvent?.projectId &&
    saveEvent?.projectId &&
    setupEvent.projectId !== saveEvent.projectId
  ) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.design_tool_pitchprint_returned_conflicting_saved_project_ids_please_save_fc1f23"));
  }
  const projectId = setupEvent?.projectId || saveEvent?.projectId || "";
  const previews = setupEvent?.previews?.length
    ? setupEvent.previews
    : saveEvent?.previews || [];
  const creatorSetup = creatorSaveSetup(product, setupEvent?.creatorSetup);
  if (!projectId || !previews.length || !creatorSetup) return null;
  const fixedColor = activeCreatorColor(creatorSetup);
  return {
    ...(saveEvent || {}),
    ...setupEvent,
    projectId,
    creatorProductId: product.id,
    previewUrl: setupEvent?.previewUrl || saveEvent?.previewUrl || previews[0] || "",
    previews,
    sidePreviews: setupEvent?.sidePreviews?.length
      ? setupEvent.sidePreviews
      : saveEvent?.sidePreviews || [],
    designId: setupEvent?.designId || saveEvent?.designId || "",
    source: setupEvent?.source || saveEvent?.source,
    numPages: setupEvent?.numPages || saveEvent?.numPages,
    meta: setupEvent?.meta || saveEvent?.meta,
    activeColor: fixedColor,
    selectedColor: fixedColor,
    selectedColors: [fixedColor],
    fixedColor,
    creatorSetup: {
      ...creatorSetup,
      activeColor: fixedColor,
      selectedColor: fixedColor,
      selectedColors: [fixedColor],
      fixedColor,
    },
  };
}

export function creatorReviewPresentation(product, selectedIndex = 0) {
  const setup = creatorSetupForProduct(product);
  const productionMethod = creatorProductProductionMethod(product);
  const savedSurfaces = Array.isArray(setup?.previewSurfaces)
    ? setup.previewSurfaces
        .map((surface, index) => ({
          side: String(surface?.side || dashboardTranslate("creator_dashboard_extended.design_tool_saved_view_value_726bb1", { dynamic: index + 1 })).trim(),
          url: typeof surface?.url === "string" ? surface.url.trim() : "",
          hasArtwork: surface?.hasArtwork === true,
          ...(creatorColorValue(surface?.color)
            ? { color: creatorColorValue(surface.color) }
            : {}),
        }))
        .filter((surface) => surface.url.startsWith("https://"))
    : [];
  const placements = Array.isArray(setup?.placements) ? setup.placements : [];
  const previews = savedSurfaces.length
    ? savedSurfaces
    : projectPreviewUrls(product)
        .filter((url) => typeof url === "string" && url.startsWith("https://"))
        .slice(0, 3)
        .map((url, index) => ({
          side: String(placements[index] || dashboardTranslate("creator_dashboard_extended.design_tool_saved_view_value_726bb1", { dynamic: index + 1 })),
          url,
          hasArtwork: true,
        }));
  const normalizedIndex = Number.isSafeInteger(selectedIndex) && selectedIndex >= 0
    ? Math.min(selectedIndex, Math.max(previews.length - 1, 0))
    : 0;
  const embroideryArtworkType = productionMethod === "EMBROIDERY"
    ? {
        TEXT_ONLY: dashboardTranslate("creator_dashboard_extended.design_tool_text_only_e19927"),
        IMAGE_OR_LOGO: dashboardTranslate("creator_dashboard_extended.design_tool_image_logo_33cf9f"),
      }[setup.embroiderySubtype] || null
    : null;

  return {
    previews,
    selectedPreview: previews[normalizedIndex] || null,
    productionMethod,
    fixedColor: String(setup?.fixedColor || "").trim(),
    embroideryArtworkType,
  };
}

function normalizePitchPrintLaunchId(value) {
  return String(value || "").trim();
}

export function creatorPitchPrintLaunchConfig(product) {
  const designId = normalizePitchPrintLaunchId(product?.pitchprintDesignId);
  const projectId = normalizePitchPrintLaunchId(product?.pitchprintProjectId);
  if (!designId) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.design_tool_pitchprint_is_not_configured_for_this_product_f8ddb6"));
  }
  return {
    designId,
    projectId,
    mode: projectId ? "edit" : "new",
  };
}

function optionValuesFromVariants(variants, pattern) {
  return Array.from(new Set(
    variants
      .map((variant) =>
        (variant.selectedOptions || []).find((option) =>
          pattern.test(String(option.name || "").trim()),
        )?.value,
      )
      .filter(Boolean),
  ));
}

function productionPricingForProduct(root, product) {
  const baseProduct = baseProductForPitchPrint(root, product);
  return parseJsonObject(
    baseProduct?.productionMethodPricing ||
      product?.productionMethodPricing ||
      product?.productionMethodPricingJson,
  );
}

async function ensurePitchPrintBaseProductConfig(root, product) {
  // Refresh on every launch; admin changes must not reuse an earlier product list.
  const products = await requestCreatorBaseProducts();
  dashboardState(root).baseProducts = products;
  const wrap = root.querySelector("[data-dashboard-base-products]");
  if (wrap && wrap.dataset.refreshing !== "true") renderBaseProducts(root, products);
  return baseProductForPitchPrint(root, product);
}

export function creatorPitchPrintConfig(root, product, identity) {
  const hydratedProduct = hydratePitchPrintProduct(root, product);
  const baseProduct = baseProductForPitchPrint(root, hydratedProduct);
  const variants = pitchPrintProductVariants(hydratedProduct);
  const setup = creatorSetupForProduct(product);
  const productionMethod = creatorProductProductionMethod(product);
  const pricing = productionPricingForProduct(root, hydratedProduct);
  const productionMethods = Array.isArray(pricing?.productionMethods)
    ? [...pricing.productionMethods].filter(method => method?.enabled !== false).map(method => ({
        ...method, code: method.code || method.id, enabled: true, currency: method.currency || pricing.currency,
      }))
    : [];
  const colorOptionValues = optionValuesFromVariants(variants, /^(color|colour|farg|färg)$/i);
  const sizeOptionValues = optionValuesFromVariants(variants, /^(size|storlek|storrelse)$/i);
  const baseProductOrigin = "global";
  const config = {
    enabled: true,
    flowMode: "CREATOR_DESIGN",
    interactionMode: "CREATOR_DESIGN",
    productOrigin: baseProductOrigin,
    baseProductOrigin,
    designMode: "creator_design",
    creatorContext: true,
    launchContext: "creator_dashboard",
    isCreatorProduct: true,
    baseProductId: baseProduct?.id || product.shopifyProductId,
    currency: pricing?.currency || variants[0]?.currency || "SEK",
    productionMethodsResolved: true,
    creatorProductId: product.id,
    creatorPublicHandle: product.creatorHandle || product.publicHandle || "",
    shopifyProductId: product.shopifyProductId,
    productId: product.shopifyProductId,
    productHandle: product.shopifyProductHandle || baseProduct?.handle || "",
    productTitle: product.baseProductTitle || baseProduct?.title || product.title || dashboardTranslate("creator_dashboard_extended.design_tool_creator_product_dd7e41"),
    variants,
    variantMatrix: variants,
    options: baseProduct?.options || [],
    colorOptionValues,
    colors: colorOptionValues,
    sizeOptionValues,
    sizes: sizeOptionValues,
    optionGroups: [
      {
        id: "color",
        label: dashboardTranslate("creator_dashboard_extended.design_tool_product_color_c475bf"),
        values: colorOptionValues,
        multiple: false,
      },
      {
        id: "size",
        label: dashboardTranslate("creator_dashboard_extended.design_tool_size_0c2cb9"),
        values: sizeOptionValues,
        multiple: false,
        hidden: true,
      },
    ],
    selectedColor: setup?.fixedColor || "",
    selectedColors: setup?.fixedColor ? [setup.fixedColor] : [],
    fixedColor: setup?.fixedColor || "",
    previewColor: setup?.previewColor || "",
    selectedProductionMethod: productionMethod,
    productionMethod,
    fixedProductionMethod: productionMethod,
    productionMethods,
    productionMethodPricing: pricing?.productionMethodPricing || {},
    supportsMultipleSelections: false,
    userId: identity?.userId || "",
  };
  window.CustomHouseCreatorPitchPrintConfig = config;
  return config;
}

export function creatorPitchPrintClientOptions({
  apiKey,
  designId,
  mode,
  locale = "sv",
  identity,
  product,
  customHouseConfig,
}) {
  const creatorSelections = {
    selectedColor: customHouseConfig.selectedColor || "",
    selectedColors: Array.isArray(customHouseConfig.selectedColors)
      ? customHouseConfig.selectedColors
      : [],
    fixedColor: customHouseConfig.fixedColor || "",
    previewColor: customHouseConfig.previewColor || "",
    selectedProductionMethod: customHouseConfig.selectedProductionMethod || "",
    productionMethod: customHouseConfig.productionMethod || "",
    fixedProductionMethod: customHouseConfig.fixedProductionMethod || "",
  };
  return {
    apiKey,
    designId,
    mode,
    langCode: normalizePitchPrintLocale(locale),
    userId: identity.userId,
    custom: true,
    isvx: true,
    flowMode: "CREATOR_DESIGN",
    interactionMode: "CREATOR_DESIGN",
    productOrigin: customHouseConfig.productOrigin,
    baseProductOrigin: customHouseConfig.baseProductOrigin,
    designMode: "creator_design",
    creatorContext: true,
    launchContext: "creator_dashboard",
    isCreatorProduct: true,
    creatorProductId: product.id,
    creatorPublicHandle: customHouseConfig.creatorPublicHandle,
    ...creatorSelections,
    customHouseConfig,
    product: {
      id: product.shopifyProductId,
      title: product.baseProductTitle || product.title || dashboardTranslate("creator_dashboard_extended.design_tool_creator_product_dd7e41"),
      name: product.baseProductTitle || product.title || dashboardTranslate("creator_dashboard_extended.design_tool_creator_product_dd7e41"),
      handle: customHouseConfig.productHandle,
      variants: customHouseConfig.variantMatrix,
      options: customHouseConfig.options,
      flowMode: "CREATOR_DESIGN",
      designMode: "creator_design",
      creatorContext: true,
      launchContext: "creator_dashboard",
      isCreatorProduct: true,
      ...creatorSelections,
    },
    userData: {
      source: "customhouse_creator_dashboard",
      ...customHouseConfig,
      ...creatorSelections,
    },
  };
}

export function normalizePitchPrintLocale(value) {
  return String(value || "")
    .trim()
    .replace(/_/g, "-")
    .toLowerCase()
    .split("-")[0] === "en"
    ? "en"
    : "sv";
}

let creatorPitchPrintLocalizationPromise = null;
let creatorPitchPrintLocalizationUrl = null;

export async function loadCreatorPitchPrintLocalization(root) {
  const configuredUrl = root?.dataset?.pitchprintLocalizationSrc;
  if (!configuredUrl) {
    throw new Error("PitchPrint localization asset URL is missing.");
  }
  const baseUrl =
    typeof document !== "undefined" && document.baseURI
      ? document.baseURI
      : import.meta.url;
  const resolvedUrl = new URL(configuredUrl, baseUrl).href;
  if (
    creatorPitchPrintLocalizationPromise &&
    creatorPitchPrintLocalizationUrl === resolvedUrl
  ) {
    return creatorPitchPrintLocalizationPromise;
  }
  creatorPitchPrintLocalizationUrl = resolvedUrl;
  creatorPitchPrintLocalizationPromise = import(resolvedUrl).then(() => {
    const host = typeof window !== "undefined" ? window : globalThis;
    const localization = host.CustomHousePitchPrintLocalization;
    if (
      !localization ||
      typeof localization.apply !== "function" ||
      typeof localization.normalizeLocale !== "function"
    ) {
      throw new Error("PitchPrint localization asset is invalid.");
    }
    return localization;
  });
  return creatorPitchPrintLocalizationPromise;
}

export function configureCreatorPitchPrintLabels(
  clientGlobal,
  locale = "sv",
  localization = null,
) {
  if (!clientGlobal || typeof clientGlobal !== "object") return;
  const language = normalizePitchPrintLocale(locale);
  const host = typeof window !== "undefined" ? window : globalThis;
  const localizationApi = localization || host.CustomHousePitchPrintLocalization;
  if (localizationApi && typeof localizationApi.apply === "function") {
    localizationApi.apply(clientGlobal, language);
  } else {
    clientGlobal.langCode = language;
  }
  const existing = clientGlobal.langEdits && typeof clientGlobal.langEdits === "object"
    ? clientGlobal.langEdits
    : {};
  clientGlobal.langEdits = {
    ...existing,
    submit_tip: language === "en" ? dashboardTranslate("creator_dashboard_extended.design_tool_submit_design_6e4118") : "SKICKA IN DESIGN",
    finish_message: language === "en"
      ? dashboardTranslate("creator_dashboard_extended.design_tool_this_is_how_your_design_will_look_submit_e0eaa5")
      : "Så här kommer din design att se ut. Vill du skicka in den för granskning nu?",
    confirm_design: language === "en" ? dashboardTranslate("creator_dashboard_extended.design_review_submit_design_b29929") : "Skicka in design",
    confirm: language === "en" ? dashboardTranslate("creator_dashboard_extended.design_review_submit_design_b29929") : "Skicka in design",
  };
}

function hydratePitchPrintProduct(root, product) {
  if (!product) return product;
  const variants = pitchPrintProductVariants(product);
  if (variants.length) return product;
  const baseProduct = (dashboardState(root).baseProducts || []).find(
    (item) => item.id === product.shopifyProductId,
  );
  const baseVariants = pitchPrintProductVariants(baseProduct);
  return baseVariants.length
    ? { ...product, baseProductVariants: baseVariants }
    : product;
}

function maskPitchPrintKey(value) {
  const key = String(value || "").trim();
  if (!key) return "";
  if (key.length <= 8) return dashboardTranslate("creator_dashboard_extended.design_tool_value_5bad92", { dynamic: key.slice(0, 2) });
  return `${key.slice(0, 4)}...${key.slice(-4)}`;
}

function pitchPrintDiagnostics(root, event, detail = {}) {
  root.__customHousePitchPrintDiagnostics =
    root.__customHousePitchPrintDiagnostics || [];
  root.__customHousePitchPrintDiagnostics.push({
    event,
    at: new Date().toISOString(),
    detail,
  });
  root.dispatchEvent(
    new CustomEvent("customhouse:pitchprint", {
      bubbles: true,
      detail: { event, ...detail },
    }),
  );
}

function getPitchPrintClientClass() {
  try {
    if (typeof PitchPrintClient === "function") {
      return PitchPrintClient;
    }
  } catch {
    // PitchPrintClient may not be declared yet.
  }
  if (typeof window.PitchPrintClient === "function") {
    return window.PitchPrintClient;
  }
  return null;
}

// eslint-disable-next-line no-unused-vars
function pitchPrintClientScripts() {
  return Array.from(document.querySelectorAll("script"))
    .map((script) => script.src || "")
    .filter((src) => src.includes("pitchprint"));
}

// eslint-disable-next-line no-unused-vars
function lexicalPitchPrintClientType() {
  try {
    return typeof PitchPrintClient;
  } catch {
    return "unavailable";
  }
}

async function waitForPitchPrintClientClass(timeoutMs = 4000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    const Client = getPitchPrintClientClass();
    if (Client) return Client;
    await new Promise((resolve) => setTimeout(resolve, 80));
  }
  return getPitchPrintClientClass();
}

async function loadScript(src) {
  await new Promise((resolve, reject) => {
    const scripts = Array.from(document.scripts);
    const existing = scripts.find((script) => script.src === src);
    if (
      existing?.dataset.loaded === "true" ||
      existing?.readyState === "complete" ||
      existing?.readyState === "loaded" ||
      (src === JQUERY_SRC && window.jQuery)
    ) {
      resolve();
      return;
    }
    if (existing) {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", reject, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.addEventListener(
      "load",
      () => {
        script.dataset.loaded = "true";
        resolve();
      },
      { once: true },
    );
    script.addEventListener("error", reject, { once: true });
    document.head.append(script);
  });
}

async function loadPitchPrintClient(root) {
  const existingClient = getPitchPrintClientClass();
  if (existingClient) return existingClient;
  const src = root.dataset.pitchprintClientSrc || PITCHPRINT_CLIENT_SRC;
  if (!src?.startsWith("https://")) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.design_review_pitchprint_client_script_is_not_configured_bfcbf0"));
  }
  const existingPitchPrintScript = Array.from(document.querySelectorAll("script")).find(
    (script) => (script.src || "").includes("pitchprint.io/rsc/js/client.js"),
  );
  if (existingPitchPrintScript) {
    const Client = await waitForPitchPrintClientClass();
    if (Client) return Client;
    throw new Error(dashboardTranslate("creator_dashboard_extended.design_review_client_constructor_error_pitchprint_client_constructor_is_unavailable_0a9abb"));
  }
  if (!window.jQuery) await loadScript(JQUERY_SRC);
  await loadScript(src);
  const Client = await waitForPitchPrintClientClass();
  if (!Client) {
    throw new Error(dashboardTranslate("creator_dashboard_extended.design_review_client_constructor_error_pitchprint_client_constructor_is_unavailable_0a9abb"));
  }
  return Client;
}

export function closeCreatorDesignerSession(
  manager,
  restoreButton = () => {},
  showProducts = () => {},
) {
  manager.isDesignerOpening = false;
  manager.designerVisible = false;
  restoreButton();
  showProducts();
}

function bindPitchPrintManager(root) {
  if (root.__customHousePitchPrintManagerBound) return;
  root.__customHousePitchPrintManagerBound = true;
  const manager = {
    client: null,
    activeCreatorProductId: "",
    activeProjectId: "",
    isDesignerOpening: false,
    token: 0,
    validationTimer: null,
    creatorSetupAbortController: null,
    showAppCalled: false,
    designerVisible: false,
    projectSaved: false,
    finalProjectSavePending: false,
    finalSubmitIntent: null,
    finalSubmitPromise: null,
    finalCloseDeferred: false,
    draftSessionSaved: false,
    draftSessionSavePromise: null,
    pendingDraftSessionSave: null,
    lastPersistedDraftProjectId: "",
    draftSaveFailureNotified: false,
    saveFailureNotified: false,
    pendingCreatorSetup: null,
    pendingPitchPrintSave: null,
    draftAutosaveController: null,
    draftAutosaveHeartbeatTimer: null,
    draftActivityAbortController: null,
    draftIframeActive: false,
    draftSourceSavePromise: null,
    draftSourceSaveResolve: null,
    draftSourceSaveReject: null,
    draftSourceSaveTimeout: null,
    draftSaveSequence: 0,
    nativeCloseApp: null,
    draftClosePromise: null,
  };
  root.__customHousePitchPrintManager = manager;

  const clearValidationTimer = () => {
    if (!manager.validationTimer) return;
    window.clearTimeout(manager.validationTimer);
    manager.validationTimer = null;
  };
  const cleanupPitchPrintSession = () => {
    clearValidationTimer();
    manager.draftAutosaveController?.dispose();
    manager.draftAutosaveController = null;
    if (manager.draftAutosaveHeartbeatTimer) {
      window.clearInterval(manager.draftAutosaveHeartbeatTimer);
      manager.draftAutosaveHeartbeatTimer = null;
    }
    if (manager.draftActivityAbortController) {
      manager.draftActivityAbortController.abort();
      manager.draftActivityAbortController = null;
    }
    if (manager.draftSourceSaveTimeout) {
      window.clearTimeout(manager.draftSourceSaveTimeout);
      manager.draftSourceSaveTimeout = null;
    }
    manager.draftSourceSaveResolve?.(false);
    manager.draftSourceSavePromise = null;
    manager.draftSourceSaveResolve = null;
    manager.draftSourceSaveReject = null;
    manager.draftIframeActive = false;
    manager.draftSaveSequence = 0;
    manager.nativeCloseApp = null;
    manager.draftClosePromise = null;
    if (manager.creatorSetupAbortController) {
      manager.creatorSetupAbortController.abort();
      manager.creatorSetupAbortController = null;
    }
    manager.client = null;
    manager.showAppCalled = false;
    manager.designerVisible = false;
    manager.projectSaved = false;
    manager.finalProjectSavePending = false;
    manager.finalSubmitIntent = null;
    manager.finalSubmitPromise = null;
    manager.finalCloseDeferred = false;
    manager.draftSessionSaved = false;
    manager.draftSessionSavePromise = null;
    manager.pendingDraftSessionSave = null;
    manager.lastPersistedDraftProjectId = "";
    manager.draftSaveFailureNotified = false;
    manager.saveFailureNotified = false;
    manager.pendingCreatorSetup = null;
    manager.pendingPitchPrintSave = null;
    manager.isDesignerOpening = false;
  };
  window.addEventListener("beforeunload", (event) => {
    if (
      !manager.designerVisible ||
      manager.projectSaved ||
      (!manager.draftAutosaveController?.isDirty() &&
        !manager.draftAutosaveController?.isSaving() &&
        !manager.draftSourceSavePromise)
    ) return;
    event.preventDefault();
    event.returnValue = "";
  });
  const hidePitchPrint = () => {
    try {
      if (typeof manager.client?.hideApp === "function") manager.client.hideApp();
      else if (typeof manager.client?.closeApp === "function") manager.client.closeApp();
    } catch {
      // PitchPrint close support varies by runtime; the review modal can still open.
    }
  };
  const bindPitchPrintEvent = (client, eventName, token, handler) => {
    if (!client || typeof client.on !== "function") return;
    client.on(eventName, (event) => {
      if (token !== manager.token) return;
      pitchPrintDiagnostics(root, eventName, {
        creatorProductId: manager.activeCreatorProductId,
        hasProjectId: Boolean(manager.activeProjectId),
      });
      handler?.(event);
    });
  };
  const settleDraftSourceSave = (error = null) => {
    if (manager.draftSourceSaveTimeout) {
      window.clearTimeout(manager.draftSourceSaveTimeout);
      manager.draftSourceSaveTimeout = null;
    }
    const resolve = manager.draftSourceSaveResolve;
    const reject = manager.draftSourceSaveReject;
    manager.draftSourceSavePromise = null;
    manager.draftSourceSaveResolve = null;
    manager.draftSourceSaveReject = null;
    if (error) {
      if (!manager.draftSaveFailureNotified) {
        manager.draftSaveFailureNotified = true;
        showCreatorToast(root, dashboardTranslate("creator_dashboard_extended.design_review_we_couldn_t_save_your_draft_please_try_5bf793"), true);
      }
      reject?.(error);
      return;
    }
    manager.draftSaveFailureNotified = false;
    resolve?.(true);
  };
  const requestPitchPrintDraftSourceSave = (product, token) => {
    if (
      manager.projectSaved ||
      manager.finalProjectSavePending ||
      token !== manager.token
    ) return Promise.resolve(false);
    if (manager.draftSourceSavePromise) return manager.draftSourceSavePromise;
    if (!manager.client || typeof manager.client.fire !== "function") {
      return Promise.reject(new Error(dashboardTranslate("creator_dashboard_extended.design_review_pitchprint_draft_saving_is_unavailable_95bc93")));
    }
    manager.draftSourceSavePromise = new Promise((resolve, reject) => {
      manager.draftSourceSaveResolve = resolve;
      manager.draftSourceSaveReject = reject;
      manager.draftSourceSaveTimeout = window.setTimeout(() => {
        if (token !== manager.token) return;
        settleDraftSourceSave(new Error(dashboardTranslate("creator_dashboard_extended.design_review_pitchprint_did_not_confirm_the_draft_save_025660")));
      }, CREATOR_DRAFT_SAVE_TIMEOUT_MS);
      try {
        // PitchPrint's supported lightweight source save serializes the active
        // canvas into the same project without running the final-submit flow.
        manager.client.fire("send-source");
        pitchPrintDiagnostics(root, "creator-draft-source-save-requested", {
          creatorProductId: product.id,
          hasProjectId: Boolean(manager.activeProjectId),
        });
      } catch (error) {
        settleDraftSourceSave(
          error instanceof Error ? error : new Error(dashboardTranslate("creator_dashboard_extended.design_review_draft_saving_failed_6b54cf")),
        );
      }
    });
    return manager.draftSourceSavePromise;
  };
  const hasFinalSubmitIntent = (product, token) => Boolean(
    manager.finalSubmitIntent &&
    manager.finalSubmitIntent.creatorProductId === String(product?.id || "") &&
    manager.finalSubmitIntent.token === token &&
    token === manager.token
  );
  const resetFinalSubmitState = () => {
    manager.finalSubmitIntent = null;
    manager.finalProjectSavePending = false;
    manager.pendingCreatorSetup = null;
    manager.pendingPitchPrintSave = null;
  };
  const showFinalSubmitFailure = (error) => {
    const message = error instanceof Error
      ? error.message
      : dashboardTranslate("creator_dashboard_extended.design_review_design_could_not_be_submitted_for_review_575ea1");
    manager.projectSaved = false;
    manager.saveFailureNotified = true;
    resetFinalSubmitState();
    if (manager.finalCloseDeferred && typeof manager.client?.showApp === "function") {
      manager.finalCloseDeferred = false;
      manager.isDesignerOpening = true;
      manager.client.showApp();
    }
    showCreatorToast(root, message, true);
    openSubmitFeedbackModal(root, { success: false, message });
  };
  const savePendingCreatorProduct = async (product, token) => {
    if (
      manager.projectSaved ||
      manager.finalSubmitPromise ||
      !hasFinalSubmitIntent(product, token)
    ) return manager.finalSubmitPromise;
    if (manager.draftSessionSavePromise) {
      await manager.draftSessionSavePromise;
      if (manager.projectSaved || !hasFinalSubmitIntent(product, token)) return;
    }
    let savePayload;
    try {
      savePayload = buildCreatorSavePayload(
        product,
        manager.pendingCreatorSetup,
        manager.pendingPitchPrintSave,
      );
    } catch (error) {
      showFinalSubmitFailure(error);
      return;
    }
    if (!savePayload) {
      pitchPrintDiagnostics(root, "creator-save-pending", {
        creatorProductId: product?.id || "",
        hasCreatorSetup: Boolean(manager.pendingCreatorSetup?.creatorSetup),
        hasProjectId: Boolean(
          manager.pendingCreatorSetup?.projectId ||
            manager.pendingPitchPrintSave?.projectId,
        ),
        previewCount:
          manager.pendingCreatorSetup?.previews?.length ||
          manager.pendingPitchPrintSave?.previews?.length ||
          0,
        hasPersistedProductionMethod: Boolean(
          creatorProductProductionMethod(product),
        ),
      });
      if (!manager.pendingCreatorSetup || !manager.pendingPitchPrintSave) {
        return;
      }
      if (!creatorProductProductionMethod(product)) {
        showFinalSubmitFailure(
          new Error(dashboardTranslate("creator_dashboard_extended.design_review_printing_method_is_missing_please_return_to_add_1ef7c0")),
        );
        return;
      }
      if (
        manager.pendingPitchPrintSave &&
        manager.pendingCreatorSetup?.creatorSetup &&
        !manager.saveFailureNotified
      ) {
        showFinalSubmitFailure(
          new Error(dashboardTranslate("creator_dashboard_extended.design_review_we_couldn_t_load_your_saved_design_please_be5661")),
        );
      }
      return;
    }
    const finalSubmitPromise = saveCreatorFinalProject({
      creatorProductId: product.id,
      savePayload,
    });
    manager.finalSubmitPromise = finalSubmitPromise;
    try {
      const saved = await finalSubmitPromise;
      if (!hasFinalSubmitIntent(product, token)) return;
      manager.projectSaved = true;
      manager.saveFailureNotified = false;
      resetFinalSubmitState();
      updateCreatorProductInState(root, saved);
      hidePitchPrint();
      cleanupPitchPrintSession();
      openDesignReviewModal(root, saved);
      showCreatorToast(root, dashboardTranslate("creator_dashboard_extended.design_review_design_saved_confirm_creator_content_settings_then_submit_9208d6"));
    } catch (error) {
      if (token === manager.token) showFinalSubmitFailure(error);
    } finally {
      if (manager.finalSubmitPromise === finalSubmitPromise) {
        manager.finalSubmitPromise = null;
      }
    }
  };
  const handlePitchPrintCreatorSetupReady = async (product, event, token) => {
    if (manager.projectSaved || token !== manager.token) return;
    const setupEvent = chooseCreatorSetupEvent(
      null,
      normalizeCreatorSetupEvent(event),
    );
    if (!setupEvent) return;
    manager.pendingCreatorSetup = setupEvent;
    if (hasFinalSubmitIntent(product, token)) {
      await savePendingCreatorProduct(product, token);
    }
  };
  const handlePitchPrintDraftSessionSaved = async (product, event, token) => {
    if (
      manager.projectSaved ||
      manager.finalProjectSavePending ||
      token !== manager.token
    ) return;
    const saveEvent = normalizePitchPrintSaveEvent(event);
    if (!saveEvent.projectId) return;
    // A repeated ID can contain newer serialized artwork. Queue every
    // successful save event so the server revalidates the current source and
    // records the latest save without changing the CreatorProduct lifecycle.
    manager.pendingDraftSessionSave = { product, saveEvent, token };
    if (manager.draftSessionSavePromise) {
      await manager.draftSessionSavePromise;
      return;
    }
    const persistLatestDraftSession = async () => {
      while (manager.pendingDraftSessionSave) {
        const pending = manager.pendingDraftSessionSave;
        manager.pendingDraftSessionSave = null;
        if (
          manager.projectSaved ||
          manager.finalProjectSavePending ||
          pending.token !== manager.token
        ) return;
        try {
          const updated = await saveCreatorProductPitchPrintDraftSession(
            pending.product.id,
            {
              projectId: pending.saveEvent.projectId,
              designId:
                pending.saveEvent.designId ||
                pending.product.pitchprintDesignId ||
                "",
            },
          );
          if (pending.token !== manager.token) return;
          manager.activeProjectId = pending.saveEvent.projectId;
          manager.lastPersistedDraftProjectId = pending.saveEvent.projectId;
          manager.draftSessionSaved = true;
          manager.draftSaveSequence += 1;
          updateCreatorProductInState(root, updated);
        } catch (error) {
          if (pending.token !== manager.token) return;
          showCreatorToast(
            root,
            error instanceof Error
              ? error.message
              : dashboardTranslate("creator_dashboard_extended.design_review_design_draft_could_not_be_saved_712379"),
            true,
          );
          throw error;
        }
      }
    };
    const persistPromise = persistLatestDraftSession();
    manager.draftSessionSavePromise = persistPromise;
    await persistPromise.finally(() => {
      if (manager.draftSessionSavePromise === persistPromise) {
        manager.draftSessionSavePromise = null;
      }
    });
  };
  const completePitchPrintDraftSave = (product, event, token) => {
    void handlePitchPrintDraftSessionSaved(product, event, token)
      .then(() => {
        const saveEvent = normalizePitchPrintSaveEvent(event);
        if (saveEvent.projectId) settleDraftSourceSave();
      })
      .catch((error) => {
        settleDraftSourceSave(
          error instanceof Error ? error : new Error(dashboardTranslate("creator_dashboard_extended.design_review_draft_saving_failed_6b54cf")),
        );
      });
  };
  const handlePitchPrintProjectSaved = async (product, event, token) => {
    if (manager.projectSaved || token !== manager.token) return;
    if (!hasFinalSubmitIntent(product, token)) {
      await handlePitchPrintDraftSessionSaved(product, event, token);
      if (normalizePitchPrintSaveEvent(event).projectId) settleDraftSourceSave();
      return;
    }
    manager.finalProjectSavePending = true;
    manager.pendingDraftSessionSave = null;
    const setupEvent = normalizeCreatorSetupEvent(event);
    manager.pendingCreatorSetup = chooseCreatorSetupEvent(
      manager.pendingCreatorSetup,
      setupEvent,
    );
    const saveEvent = normalizePitchPrintSaveEvent(event);
    manager.pendingPitchPrintSave = saveEvent;
    pitchPrintDiagnostics(root, "creator-save-contract", {
      hasProjectId: Boolean(saveEvent.projectId),
      hasDesignId: Boolean(saveEvent.designId),
      previewCount: saveEvent.previews?.length || 0,
      activeColor: setupEvent?.creatorSetup?.fixedColor || "",
      activeSides: Array.isArray(setupEvent?.creatorSetup?.placements)
        ? setupEvent.creatorSetup.placements.length
        : 0,
    });
    await savePendingCreatorProduct(product, token);
  };
  const creatorConfigTargets = new Map();
  const sendCreatorConfig = (target, origin) => {
    const payload = window.CustomHouseCreatorPitchPrintConfig;
    if (!payload || !target?.postMessage) return;
    for (const type of ['CUSTOMHOUSE_PP_FULL_PRODUCT_CONFIG', 'CUSTOMHOUSE_PP_CREATOR_CONFIG_DATA', 'CUSTOMHOUSE_PP_ORDER_CONFIG_DATA']) {
      target.postMessage({ type, payload }, origin);
    }
    console.info('[CustomHouse PitchPrint] METHOD_HANDOFF', {
      FLOW_MODE: payload.flowMode, PRODUCT_ID: payload.productId,
      METHOD_COUNT: payload.productionMethods.length,
      METHOD_CODES: payload.productionMethods.map(method => method.code || method.id),
      CURRENCY: payload.currency, CONFIG_EVENT_TYPE: 'CUSTOMHOUSE_PP_FULL_PRODUCT_CONFIG',
    });
  };
  const resendCreatorConfig = () => {
    for (const iframe of document.querySelectorAll('iframe')) {
      try {
        const url = new URL(iframe.src, window.location.origin);
        if (url.origin === 'https://pitchprint.io') creatorConfigTargets.set(iframe.contentWindow, url.origin);
      } catch { /* Ignore unrelated frames. */ }
    }
    for (const [target, origin] of creatorConfigTargets) sendCreatorConfig(target, origin);
  };
  const bindCreatorSetupWindowEvents = (product, token) => {
    creatorConfigTargets.clear();
    if (manager.creatorSetupAbortController) {
      manager.creatorSetupAbortController.abort();
    }
    const controller = new AbortController();
    manager.creatorSetupAbortController = controller;
    window.addEventListener(
      "message",
      (event) => {
        if (token !== manager.token) return;
        const allowedOrigin = event.origin === 'https://pitchprint.io' || event.origin === window.location.origin;
        const type = event?.data?.type;
        if (['CUSTOMHOUSE_PP_CREATOR_CONFIG_REQUEST', 'CUSTOMHOUSE_PP_ORDER_CONFIG_REQUEST', 'CUSTOMHOUSE_PP_FULL_PRODUCT_CONFIG_REQUEST', 'CUSTOMHOUSE_PP_VARIANTS_REQUEST'].includes(type)) {
          if (!allowedOrigin || !event.source) return;
          creatorConfigTargets.set(event.source, event.origin);
          sendCreatorConfig(event.source, event.origin);
          return;
        }
        if (type === 'CUSTOMHOUSE_PP_ORDER_CONFIG_ACK') {
          if (!allowedOrigin || !creatorConfigTargets.has(event.source)) return;
          console.info('[CustomHouse PitchPrint] CONFIG_ACK', {
            PP_CONFIG_ACK_PRODUCT_ID: window.CustomHouseCreatorPitchPrintConfig?.productId,
            PP_CONFIG_ACK_METHOD_COUNT: window.CustomHouseCreatorPitchPrintConfig?.productionMethods?.length || 0,
            PP_CONFIG_ACK_METHOD_CODES: window.CustomHouseCreatorPitchPrintConfig?.productionMethods?.map(method => method.code || method.id) || [],
          });
          return;
        }
        if (type === "CUSTOMHOUSE_PP_CREATOR_FINAL_SUBMIT_INTENT") {
          if (!allowedOrigin || !event.source) return;
          const payload = event?.data?.payload;
          const creatorProductId = String(payload?.creatorProductId || "").trim();
          const requestId = String(payload?.requestId || "").trim();
          if (
            creatorProductId !== String(product.id) ||
            !/^[A-Za-z0-9_.:-]{8,120}$/.test(requestId)
          ) return;
          manager.finalSubmitIntent = { creatorProductId, requestId, token };
          manager.finalProjectSavePending = true;
          manager.finalCloseDeferred = false;
          manager.saveFailureNotified = false;
          manager.pendingDraftSessionSave = null;
          manager.pendingCreatorSetup = null;
          manager.pendingPitchPrintSave = null;
          event.source.postMessage(
            {
              type: "CUSTOMHOUSE_PP_CREATOR_FINAL_SUBMIT_INTENT_ACK",
              payload: { creatorProductId, requestId },
            },
            event.origin,
          );
          pitchPrintDiagnostics(root, "creator-final-submit-intent", {
            creatorProductId,
            hasProjectId: Boolean(manager.activeProjectId),
          });
          return;
        }
        if (event?.data?.type !== "CUSTOMHOUSE_PP_CREATOR_SETUP_READY") return;
        void handlePitchPrintCreatorSetupReady(product, event, token);
      },
      { signal: controller.signal },
    );
    window.addEventListener(
      "customhouse:pitchprint-creator-setup-ready",
      (event) => {
        void handlePitchPrintCreatorSetupReady(product, event, token);
      },
      { signal: controller.signal },
    );
  };
  const pitchPrintFrame = () =>
    Array.from(document.querySelectorAll("iframe")).find((iframe) => {
      try {
        return new URL(iframe.src, window.location.origin).origin === "https://pitchprint.io";
      } catch {
        return false;
      }
    }) || null;
  const markCreatorDraftDirty = () => {
    if (!manager.designerVisible || manager.projectSaved) return;
    manager.draftAutosaveController?.markDirty();
  };
  const startCreatorDraftAutosaveTracking = (token) => {
    if (token !== manager.token || manager.draftActivityAbortController) return;
    const controller = new AbortController();
    manager.draftActivityAbortController = controller;
    const frame = pitchPrintFrame();
    if (frame) {
      frame.addEventListener("pointerenter", () => {
        manager.draftIframeActive = true;
        markCreatorDraftDirty();
      }, { signal: controller.signal });
      frame.addEventListener("pointerleave", () => {
        manager.draftIframeActive = false;
        markCreatorDraftDirty();
      }, { signal: controller.signal });
    }
    window.addEventListener("blur", () => {
      window.setTimeout(() => {
        if (token !== manager.token) return;
        if (document.activeElement === frame) {
          manager.draftIframeActive = true;
          markCreatorDraftDirty();
        }
      }, 0);
    }, { signal: controller.signal });
    window.addEventListener("focus", () => {
      manager.draftIframeActive = false;
    }, { signal: controller.signal });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "hidden") return;
      void manager.draftAutosaveController?.flush({ force: true }).catch(() => {});
    }, { signal: controller.signal });
    manager.draftAutosaveHeartbeatTimer = window.setInterval(() => {
      if (
        token === manager.token &&
        manager.designerVisible &&
        (manager.draftIframeActive || document.activeElement === frame)
      ) {
        markCreatorDraftDirty();
      }
    }, CREATOR_DRAFT_AUTOSAVE_HEARTBEAT_MS);
  };
  const installControlledPitchPrintClose = (client, product, token, restoreButton) => {
    if (typeof client.closeApp !== "function") return;
    const nativeCloseApp = client.closeApp.bind(client);
    manager.nativeCloseApp = nativeCloseApp;
    client.closeApp = (...args) => {
      if (token !== manager.token || manager.projectSaved) {
        return nativeCloseApp(...args);
      }
      if (
        manager.finalSubmitIntent ||
        manager.finalProjectSavePending ||
        manager.finalSubmitPromise
      ) {
        manager.finalCloseDeferred = true;
        return false;
      }
      if (manager.draftClosePromise) return manager.draftClosePromise;
      const initialSaveSequence = manager.draftSaveSequence;
      manager.draftClosePromise = (async () => {
        if (manager.draftSessionSavePromise) {
          await manager.draftSessionSavePromise;
        }
        if (manager.draftSaveSequence === initialSaveSequence) {
          await manager.draftAutosaveController?.flush({ force: true });
        }
        return nativeCloseApp(...args);
      })().catch((error) => {
        manager.draftClosePromise = null;
        manager.isDesignerOpening = false;
        restoreButton();
        showCreatorToast(
          root,
          error instanceof Error
            ? error.message
            : dashboardTranslate("creator_dashboard_extended.design_review_draft_could_not_be_saved_the_editor_remains_8eaefb"),
          true,
        );
        return false;
      });
      return manager.draftClosePromise;
    };
  };
  const openPitchPrintDesigner = async (product, sourceButton = null) => {
    if (!product?.id || manager.isDesignerOpening) return;
    cleanupPitchPrintSession();
    manager.isDesignerOpening = true;
    manager.activeCreatorProductId = product.id;
    manager.token += 1;
    const token = manager.token;
    const restoreButton = setActionLoading(sourceButton, "Preparing designer...");
    try {
      if (!creatorProductProductionMethod(product)) {
        throw new Error(
          dashboardTranslate("creator_dashboard_extended.design_review_printing_method_is_missing_please_return_to_add_1ef7c0"),
        );
      }
      const launchConfig = creatorPitchPrintLaunchConfig(product);
      const designId = launchConfig.designId;
      const projectId = launchConfig.projectId;
      const mode = launchConfig.mode;
      manager.activeProjectId = projectId;
      manager.lastPersistedDraftProjectId = projectId;
      const apiKey = root.dataset.pitchprintApiKey || "";
      if (!apiKey) throw new Error(dashboardTranslate("creator_dashboard_extended.design_review_pitchprint_public_api_key_is_not_configured_6b08d9"));
      pitchPrintDiagnostics(root, "config", {
        clientSrc: root.dataset.pitchprintClientSrc || PITCHPRINT_CLIENT_SRC,
        apiKey: maskPitchPrintKey(apiKey),
        designIdPresent: Boolean(designId),
        projectIdPresent: Boolean(projectId),
        designIdLength: designId.length,
        projectIdLength: projectId.length,
        mode,
      });
      const [Client, identity, pitchPrintLocalization] = await Promise.all([
        loadPitchPrintClient(root),
        requestPitchPrintIdentity(),
        loadCreatorPitchPrintLocalization(root),
        ensurePitchPrintBaseProductConfig(root, product),
      ]);
      if (token !== manager.token) return;
      const customHouseConfig = creatorPitchPrintConfig(root, product, identity);
      const clientOptions = creatorPitchPrintClientOptions({
        apiKey,
        designId,
        mode,
        locale: document.documentElement.lang,
        identity,
        product,
        customHouseConfig,
      });
      window.PPCLIENT ||= {};
      window.PPCLIENT.userAccountPath = "/pages/creator-dashboard";
      configureCreatorPitchPrintLabels(
        window.PPCLIENT,
        document.documentElement.lang,
        pitchPrintLocalization,
      );
      bindCreatorSetupWindowEvents(product, token);
      const client = new Client({
        ...clientOptions,
        ...(projectId ? { projectId } : {}),
      });
      manager.client = client;
      manager.draftAutosaveController = createCreatorDraftAutosaveController({
        onSave: () => requestPitchPrintDraftSourceSave(product, token),
      });
      installControlledPitchPrintClose(client, product, token, restoreButton);
      for (const ready of ['lib-ready', 'before-show', 'app-shown', 'editor-shown']) {
        bindPitchPrintEvent(client, ready, token, resendCreatorConfig);
      }
      bindPitchPrintEvent(client, "lib-ready", token);
      bindPitchPrintEvent(client, "before-show", token);
      bindPitchPrintEvent(client, "app-shown", token, () => {
        manager.isDesignerOpening = false;
        manager.designerVisible = true;
        startCreatorDraftAutosaveTracking(token);
        restoreButton();
      });
      bindPitchPrintEvent(client, "editor-shown", token, () => {
        manager.isDesignerOpening = false;
        manager.designerVisible = true;
        startCreatorDraftAutosaveTracking(token);
        restoreButton();
      });
      for (const eventName of [
        "page-created",
        "template-color-changed",
        "app-client-canvasResized",
      ]) {
        bindPitchPrintEvent(client, eventName, token, markCreatorDraftDirty);
      }
      bindPitchPrintEvent(client, "session-saved", token, (event) => {
        completePitchPrintDraftSave(product, event, token);
      });
      bindPitchPrintEvent(client, "send-client-session", token, (event) => {
        completePitchPrintDraftSave(product, event, token);
      });
      bindPitchPrintEvent(client, "project-saved", token, (event) => {
        void handlePitchPrintProjectSaved(product, event, token);
      });
      bindPitchPrintEvent(client, "after-close-app", token, () => {
        if (manager.finalSubmitIntent || manager.finalProjectSavePending || manager.finalSubmitPromise) {
          manager.finalCloseDeferred = true;
          manager.designerVisible = false;
          restoreButton();
          return;
        }
        closeCreatorDesignerSession(manager, restoreButton, () => {
          goToMyProductsTab(root);
        });
        cleanupPitchPrintSession();
      });
      bindPitchPrintEvent(client, "error", token, (event) => {
        clearValidationTimer();
        manager.isDesignerOpening = false;
        restoreButton();
        showCreatorToast(root, dashboardTranslate("creator_dashboard_extended.design_review_unable_to_open_the_designer_please_try_again_985d59"), true);
        pitchPrintDiagnostics(root, "app-error", { data: event?.data || null });
      });
      bindPitchPrintEvent(client, "app-validated", token, () => {
        clearValidationTimer();
        if (manager.showAppCalled) return;
        manager.showAppCalled = true;
        pitchPrintDiagnostics(root, "showApp", {
          creatorProductId: product.id,
          resumedProject: Boolean(projectId),
        });
        client.showApp();
      });
      manager.validationTimer = window.setTimeout(() => {
        if (manager.showAppCalled || token !== manager.token) return;
        manager.isDesignerOpening = false;
        restoreButton();
        showCreatorToast(root, dashboardTranslate("creator_dashboard_extended.design_review_unable_to_open_the_designer_please_try_again_985d59"), true);
        pitchPrintDiagnostics(root, "app-validation-timeout", {
          designIdPresent: Boolean(designId),
          projectIdPresent: Boolean(projectId),
          designIdLength: designId.length,
          projectIdLength: projectId.length,
          mode,
        });
      }, 12000);
    } catch (error) {
      manager.isDesignerOpening = false;
      restoreButton();
      showCreatorToast(
        root,
        error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.design_review_unable_to_open_the_designer_please_try_again_985d59"),
        true,
      );
      pitchPrintDiagnostics(root, "error", {
        message: error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.design_review_pitchprint_could_not_be_loaded_1bbd9d"),
      });
    }
  };
  root.__customHouseOpenPitchPrintDesigner = openPitchPrintDesigner;
}

function bindCreatorProductSubmission(root) {
  if (root.__customHouseCreatorProductSubmissionBound) return;
  root.__customHouseCreatorProductSubmissionBound = true;
  root.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-creator-product-submit]");
    if (!button) return;
    const restoreButton = setActionLoading(button, "Opening review...");
    try {
      const productId = button.dataset.creatorProductSubmit;
      let product = creatorProductById(root, productId);
      if (!product) {
        const current = await requestCurrentCreatorProduct(productId);
        product = current.product;
        updateCreatorProductInState(root, product);
      }
      openDesignReviewModal(root, product);
    } catch (error) {
      showCreatorToast(
        root,
        error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.design_review_creator_product_review_could_not_be_opened_5d5bbf"),
        true,
      );
    } finally {
      restoreButton();
    }
  });
}

export function bindCreatorDesignActions(root) {
  if (root.__customHouseCreatorDesignActionsBound) return;
  root.__customHouseCreatorDesignActionsBound = true;
  root.addEventListener("click", async (event) => {
    const startButton = event.target.closest("[data-base-product-start]");
    if (startButton) {
      event.preventDefault();
      const state = dashboardState(root);
      const baseProduct = (state.baseProducts || []).find(
        (product) => product.id === startButton.dataset.baseProductStart,
      );
      const card = startButton.closest(".customhouse-base-product-card");
      const methodSelect = card?.querySelector("[data-base-product-method]");
      const startDecision = creatorStartDesignGate(methodSelect?.value);
      if (!startDecision.allowed) {
        showCreatorPrintingMethodError(root, card);
        methodSelect?.focus();
        methodSelect?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        return;
      }
      clearCreatorPrintingMethodError(root, card);
      const selectedProductionMethod = startDecision.selectedProductionMethod;
      if (!baseProduct?.pitchprintDesignId) {
        showCreatorToast(root, dashboardTranslate("creator_dashboard_extended.design_review_this_product_is_not_available_for_design_yet_660da0"), true);
        return;
      }
      const key = `start:${baseProduct.id}`;
      if (state.actionLoading.has(key)) return;
      state.actionLoading.add(key);
      const restoreButton = setActionLoading(startButton, "Preparing designer...", { disable: false });
      try {
        const created = await createCreatorProductDraft({
          shopifyProductId: baseProduct.id,
          title: baseProduct.title,
          description: "",
          pitchprintDesignId: baseProduct.pitchprintDesignId,
          selectedProductionMethod,
          fixedProductionMethod: selectedProductionMethod,
        });
        created._customHouseCreatorSetup = {
          schema: "creator_design_setup_v1",
          flowMode: "CREATOR_DESIGN",
          interactionMode: "CREATOR_DESIGN",
          productOrigin: "global",
          baseProductOrigin: "global",
          designMode: "creator_design",
          creatorContext: true,
          launchContext: "creator_dashboard",
          isCreatorProduct: true,
          selectedProductionMethod,
          productionMethod: selectedProductionMethod,
          fixedProductionMethod: selectedProductionMethod,
        };
        updateCreatorProductInState(root, created);
        showCreatorToast(root, dashboardTranslate("creator_dashboard_extended.design_review_draft_created_3807dd"));
        await root.__customHouseOpenPitchPrintDesigner?.(created, startButton);
      } catch (error) {
        restoreButton();
        showCreatorToast(
          root,
          error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.design_review_unable_to_open_the_designer_please_try_again_985d59"),
          true,
        );
      } finally {
        state.actionLoading.delete(key);
      }
      return;
    }

    const editButton = event.target.closest("[data-creator-product-design]");
    if (!editButton) return;
    const restoreButton = setActionLoading(editButton, "Loading saved design…");
    try {
      const { product, products } = await requestCurrentCreatorProduct(
        editButton.dataset.creatorProductDesign,
      );
      dashboardState(root).creatorProducts = products;
      root.__customHouseCreatorProducts = products;
      updateCreatorProductInState(root, product);
      if (!["DRAFT", "REJECTED"].includes(String(product.status || "").toUpperCase())) {
        throw new Error(dashboardTranslate("creator_dashboard_extended.design_review_this_creator_product_is_no_longer_editable_64ddf2"));
      }
      restoreButton();
      await root.__customHouseOpenPitchPrintDesigner?.(product);
    } catch (error) {
      restoreButton();
      showCreatorToast(
        root,
        error instanceof Error
          ? error.message
          : dashboardTranslate("creator_dashboard_extended.design_review_unable_to_load_the_saved_design_please_try_c8d70e"),
        true,
      );
    }
  });
}

function lockReviewModalScroll(root) {
  if (!root.__customHousePreviousOverflow) {
    root.__customHousePreviousOverflow = document.body.style.overflow || "";
  }
  document.documentElement.classList.add("customhouse-modal-open");
  document.body.classList.add("customhouse-modal-open");
  document.body.style.overflow = "hidden";
}

function unlockReviewModalScroll(root) {
  document.documentElement.classList.remove("customhouse-modal-open");
  document.body.classList.remove("customhouse-modal-open");
  document.body.style.overflow = root.__customHousePreviousOverflow || "";
  root.__customHousePreviousOverflow = "";
}

function renderReviewPreviews(root, product) {
  const previews = dashboardModalQuery(root, "[data-dashboard-review-previews]");
  if (!previews) return;
  previews.replaceChildren();
  const presentation = creatorReviewPresentation(product);
  if (!presentation.previews.length) {
    const empty = document.createElement("span");
    empty.className = "ch-creator-modal__preview-empty";
    empty.textContent = dashboardTranslate("creator_dashboard_extended.design_review_preview_unavailable_a868ce");
    previews.append(empty);
    return;
  }
  const entries = presentation.previews.map((surface) => ({
    url: surface.url,
    label: surface.side,
  }));
  const main = document.createElement("figure");
  main.className = "ch-creator-modal__preview ch-creator-modal__preview--main";
  const mainImage = document.createElement("img");
  mainImage.src = entries[0].url;
  mainImage.alt = `${entries[0].label} design preview`;
  const mainCaption = document.createElement("figcaption");
  mainCaption.textContent = entries[0].label;
  main.append(mainImage, mainCaption);
  previews.append(main);

  if (entries.length > 1) {
    const controls = document.createElement("div");
    controls.className = "ch-creator-modal__preview-controls";
    entries.forEach((entry, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ch-creator-modal__preview-control";
      button.textContent = entry.label;
      button.setAttribute("aria-pressed", String(index === 0));
      button.addEventListener("click", () => {
        mainImage.src = entry.url;
        mainImage.alt = `${entry.label} design preview`;
        mainCaption.textContent = entry.label;
        controls.querySelectorAll("button").forEach((item) =>
          item.setAttribute("aria-pressed", String(item === button)),
        );
      });
      controls.append(button);
    });
    previews.append(controls);
  }
}

function renderReviewVariantSelections(root, product) {
  const summary = dashboardModalQuery(root, "[data-dashboard-review-variants]");
  if (!summary) return;
  summary.replaceChildren();
  const setup = creatorSetupForProduct(product);
  if (!setup) {
    const empty = document.createElement("p");
    empty.className = "ch-creator-modal__variant-empty";
    empty.textContent = dashboardTranslate("creator_dashboard_extended.design_review_choose_one_color_and_confirm_copyright_5cd91f");
    summary.append(empty);
    return;
  }
  const title = document.createElement("strong");
  title.textContent = dashboardTranslate("creator_dashboard_extended.design_review_creator_setup_6a7dd4");
  const list = document.createElement("ul");
  const presentation = creatorReviewPresentation(product);
  const methodCode = presentation.productionMethod;
  const baseProduct = baseProductForPitchPrint(root, product);
  const configuredMethod = (baseProduct?.productionMethods || []).find(
    (method) => String(method?.id || "").trim().toUpperCase() === methodCode,
  );
  const methodLabel = String(configuredMethod?.label || "").trim() ||
    String(methodCode || "").toLowerCase().split("_").filter(Boolean)
      .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`).join(" ");
  const rows = [
    methodCode
      ? dashboardTranslate("creator_dashboard_extended.design_review_printing_method_value_abb664", { dynamic: methodLabel })
      : dashboardTranslate("creator_dashboard_extended.design_review_printing_method_is_missing_please_return_to_add_1ef7c0"),
    `Color: ${presentation.fixedColor}`,
    `Designed placements: ${setup.placementCount}`,
  ];
  const artworkType = presentation.embroideryArtworkType;
  if (artworkType) rows.splice(1, 0, `Artwork type: ${artworkType}`);
  rows.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    list.append(item);
  });
  summary.append(title, list);
}

function creatorContentReviewMetadata(root) {
  const modal = dashboardModalQuery(root, "[data-dashboard-review-modal]");
  return {
    creatorContentOptIn: modal?.querySelector("[data-dashboard-creator-content-opt-in]")?.checked !== false,
    creatorContentTags: Array.isArray(root.__customHouseReviewTags)
      ? [...root.__customHouseReviewTags]
      : [],
  };
}

function normalizeCreatorContentTagInput(value) {
  return String(value || "").trim().replace(/\s+/gu, " ");
}

function setCreatorContentReviewStatus(root, message, isError = false) {
  const status = dashboardModalQuery(root, "[data-dashboard-creator-content-status]");
  if (!status) return;
  status.textContent = message || "";
  status.dataset.error = isError ? "true" : "false";
}

function renderCreatorContentReviewEditor(root) {
  const modal = dashboardModalQuery(root, "[data-dashboard-review-modal]");
  if (!modal) return;
  const tags = Array.isArray(root.__customHouseReviewTags) ? root.__customHouseReviewTags : [];
  const list = modal.querySelector("[data-dashboard-creator-content-tags]");
  const input = modal.querySelector("[data-dashboard-creator-content-tag-input]");
  const add = modal.querySelector("[data-dashboard-creator-content-tag-add]");
  const counter = modal.querySelector("[data-dashboard-creator-content-tag-count]");
  const optIn = modal.querySelector("[data-dashboard-creator-content-opt-in]");
  const panel = modal.querySelector("[data-dashboard-creator-content-tags-panel]");
  if (list) {
    list.replaceChildren();
    tags.forEach((tag, index) => {
      const chip = document.createElement("span");
      chip.className = "ch-creator-content-editor__tag";
      chip.append(document.createTextNode(tag));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.setAttribute("aria-label", dashboardTranslate("creator_dashboard_extended.design_details_and_actions_remove_value_a1d41c", { dynamic: tag }));
      remove.textContent = "×";
      remove.addEventListener("click", () => {
        root.__customHouseReviewTags.splice(index, 1);
        renderCreatorContentReviewEditor(root);
        queueCreatorContentReviewSave(root);
      });
      chip.append(remove);
      list.append(chip);
    });
  }
  if (counter) counter.textContent = dashboardTranslate("creator_dashboard_extended.design_details_and_actions_value_5_tags_a1409c", { dynamic: tags.length });
  if (input) input.disabled = tags.length >= 5 || optIn?.checked === false;
  if (add) add.disabled = tags.length >= 5 || optIn?.checked === false;
  if (panel) panel.hidden = optIn?.checked === false;
}

function addCreatorContentReviewTag(root) {
  const input = dashboardModalQuery(root, "[data-dashboard-creator-content-tag-input]");
  const tag = normalizeCreatorContentTagInput(input?.value);
  if (!tag) {
    setCreatorContentReviewStatus(root, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_enter_a_tag_first_64da8c"), true);
    return;
  }
  if ([...tag].length > 30 || /[<>]/u.test(tag)) {
    setCreatorContentReviewStatus(root, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_use_a_safe_tag_with_30_characters_or_1e5e5a"), true);
    return;
  }
  const tags = Array.isArray(root.__customHouseReviewTags) ? root.__customHouseReviewTags : [];
  if (tags.length >= 5) {
    setCreatorContentReviewStatus(root, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_you_can_add_up_to_5_tags_db7e83"), true);
    return;
  }
  if (tags.some((value) => value.toLocaleLowerCase() === tag.toLocaleLowerCase())) {
    setCreatorContentReviewStatus(root, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_that_tag_is_already_added_eae2df"), true);
    return;
  }
  tags.push(tag);
  root.__customHouseReviewTags = tags;
  if (input) input.value = "";
  setCreatorContentReviewStatus(root, "");
  renderCreatorContentReviewEditor(root);
  queueCreatorContentReviewSave(root);
}

async function persistCreatorContentReview(root) {
  const product = root.__customHouseReviewProduct;
  if (!product?.id || !["DRAFT", "REJECTED"].includes(String(product.status || "").toUpperCase())) {
    return product;
  }
  if (root.__customHouseReviewSavePromise) return root.__customHouseReviewSavePromise;
  setCreatorContentReviewStatus(root, dashboardTranslate("creator_dashboard_extended.design_review_updating_e4ca41"));
  const promise = saveCreatorContentMetadata(product.id, creatorContentReviewMetadata(root));
  root.__customHouseReviewSavePromise = promise;
  try {
    const updated = await promise;
    updateCreatorProductInState(root, updated);
    root.__customHouseReviewProduct = updated;
    setCreatorContentReviewStatus(root, dashboardTranslate("creator_dashboard_extended.design_review_saved_da6883"));
    return updated;
  } catch (error) {
    setCreatorContentReviewStatus(
      root,
      error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.design_review_settings_could_not_be_saved_713896"),
      true,
    );
    throw error;
  } finally {
    root.__customHouseReviewSavePromise = null;
  }
}

function queueCreatorContentReviewSave(root) {
  window.clearTimeout(root.__customHouseReviewSaveTimer);
  setCreatorContentReviewStatus(root, dashboardTranslate("creator_dashboard_extended.design_review_unsaved_changes_b299d9"));
  root.__customHouseReviewSaveTimer = window.setTimeout(() => {
    void flushCreatorContentReview(root).catch(() => {});
  }, 350);
}

async function flushCreatorContentReview(root) {
  window.clearTimeout(root.__customHouseReviewSaveTimer);
  if (root.__customHouseReviewSavePromise) {
    await root.__customHouseReviewSavePromise;
  }
  return persistCreatorContentReview(root);
}

async function loadCreatorContentTagSuggestions(root) {
  if (!Array.isArray(root.__customHouseCreatorContentSuggestions)) {
    try {
      const response = await fetch("/apps/customhouse/creator-content?format=json", {
        credentials: "same-origin",
        headers: { Accept: "application/json" },
      });
      const body = await response.json().catch(() => null);
      root.__customHouseCreatorContentSuggestions = Array.isArray(body?.data?.categories)
        ? body.data.categories.slice(0, 50)
        : [];
    } catch {
      root.__customHouseCreatorContentSuggestions = [];
    }
  }
  dashboardModalQueryAll(root, "[data-dashboard-creator-content-tag-suggestions]").forEach((datalist) => {
    datalist.replaceChildren();
    root.__customHouseCreatorContentSuggestions.forEach((tag) => {
      const option = document.createElement("option");
      option.value = String(tag);
      datalist.append(option);
    });
  });
}

function closeDesignReviewModal(root) {
  const modal = dashboardModalQuery(root, "[data-dashboard-review-modal]");
  if (modal) modal.hidden = true;
  unlockReviewModalScroll(root);
  root.__customHouseReviewProduct = null;
}

function openDesignReviewModal(root, product) {
  const modal = dashboardModalQuery(root, "[data-dashboard-review-modal]");
  if (!modal || !product) return;
  root.__customHouseReviewProduct = product;
  const title = modal.querySelector("#customhouse-review-modal-title");
  const description = modal.querySelector("#customhouse-review-modal-description");
  const productName = modal.querySelector("[data-dashboard-review-product]");
  const status = modal.querySelector("[data-dashboard-review-status]");
  const primary = modal.querySelector("[data-dashboard-review-submit]");
  if (title) title.textContent = product.status === "REJECTED" ? dashboardTranslate("creator_dashboard_extended.design_review_changes_saved_7a4799") : dashboardTranslate("creator_dashboard_extended.design_review_design_saved_57751b");
  if (description) description.textContent = dashboardTranslate("creator_dashboard_extended.design_review_review_your_design_before_submitting_it_for_approval_441b09");
  if (productName) productName.textContent = product.title || product.baseProductTitle || dashboardTranslate("creator_dashboard_extended.design_review_creator_product_e9b688");
  if (status) {
    status.className = `customhouse-status-badge customhouse-status-badge--${String(product.status || "DRAFT").toLowerCase()}`;
    status.textContent = creatorProductStatusLabel(product.status);
  }
  if (primary) primary.textContent = product.status === "REJECTED" ? dashboardTranslate("creator_dashboard_extended.design_review_resubmit_design_32d113") : dashboardTranslate("creator_dashboard_extended.design_review_submit_design_b29929");
  const optIn = modal.querySelector("[data-dashboard-creator-content-opt-in]");
  if (optIn) optIn.checked = product.creatorContentOptIn !== false;
  root.__customHouseReviewTags = Array.isArray(product.creatorContentTags)
    ? [...product.creatorContentTags].slice(0, 5)
    : [];
  setCreatorContentReviewStatus(root, "");
  renderCreatorContentReviewEditor(root);
  void loadCreatorContentTagSuggestions(root);
  renderReviewPreviews(root, product);
  renderReviewVariantSelections(root, product);
  modal.hidden = false;
  lockReviewModalScroll(root);
  window.setTimeout(() => modal.querySelector("[data-dashboard-review-edit]")?.focus(), 0);
}

function bindDesignReviewModal(root) {
  if (root.__customHouseDesignReviewBound) return;
  root.__customHouseDesignReviewBound = true;
  dashboardModalQueryAll(root, "[data-dashboard-review-close]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await flushCreatorContentReview(root);
        closeDesignReviewModal(root);
      } catch {
        // Keep the panel open until the current Creator metadata is saved.
      }
    });
  });
  dashboardModalQuery(root, "[data-dashboard-review-draft]")?.addEventListener("click", async () => {
    try {
      await flushCreatorContentReview(root);
      closeDesignReviewModal(root);
      showCreatorToast(root, dashboardTranslate("creator_dashboard_extended.design_review_design_and_creator_content_settings_saved_as_draft_6f0e22"));
    } catch {
      // The inline status keeps the modal open with the authoritative server error.
    }
  });
  dashboardModalQuery(root, "[data-dashboard-review-edit]")?.addEventListener("click", async (event) => {
    try {
      const product = await flushCreatorContentReview(root);
      closeDesignReviewModal(root);
      if (product) await root.__customHouseOpenPitchPrintDesigner?.(product, event.currentTarget);
    } catch {
      // Keep the modal open until the metadata is saved safely.
    }
  });
  dashboardModalQuery(root, "[data-dashboard-review-submit]")?.addEventListener("click", async (event) => {
    const product = root.__customHouseReviewProduct;
    if (!product?.id) return;
    const restoreButton = setActionLoading(event.currentTarget, "Submitting...");
    try {
      await flushCreatorContentReview(root);
      const updated = await submitCreatorProductForReview(
        product.id,
        creatorContentReviewMetadata(root),
      );
      updateCreatorProductInState(root, updated);
      closeDesignReviewModal(root);
      openSubmitFeedbackModal(root, { success: true });
    } catch (error) {
      openSubmitFeedbackModal(root, {
        success: false,
        message: error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.base_products_and_submission_creator_product_could_not_be_submitted_4d9746"),
      });
    } finally {
      restoreButton();
    }
  });
  dashboardModalQuery(root, "[data-dashboard-creator-content-opt-in]")?.addEventListener("change", () => {
    renderCreatorContentReviewEditor(root);
    queueCreatorContentReviewSave(root);
  });
  dashboardModalQuery(root, "[data-dashboard-creator-content-tag-add]")?.addEventListener("click", () => {
    addCreatorContentReviewTag(root);
  });
  dashboardModalQuery(root, "[data-dashboard-creator-content-tag-input]")?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    addCreatorContentReviewTag(root);
  });
  document.addEventListener("keydown", async (event) => {
    const modal = dashboardModalQuery(root, "[data-dashboard-review-modal]");
    if (event.key !== "Escape" || !modal || modal.hidden) return;
    try {
      await flushCreatorContentReview(root);
      closeDesignReviewModal(root);
    } catch {
      // Keep the panel open until the current Creator metadata is saved.
    }
  });
}

function creatorProductDetailsPayload(root) {
  const modal = dashboardModalQuery(root, "[data-dashboard-details-modal]");
  return {
    title: modal?.querySelector("[data-dashboard-details-title]")?.value || "",
    description: modal?.querySelector("[data-dashboard-details-description]")?.value || "",
    creatorContentTags: Array.isArray(root.__customHouseDetailsTags)
      ? [...root.__customHouseDetailsTags]
      : [],
  };
}

function creatorContentTagsMatch(left, right) {
  const normalize = (values) => (Array.isArray(values) ? values : [])
    .map((value) => normalizeCreatorContentTagInput(value).toLocaleLowerCase());
  return JSON.stringify(normalize(left)) === JSON.stringify(normalize(right));
}

function setDesignDetailsTagStatus(root, message, isError = false) {
  const status = dashboardModalQuery(root, "[data-dashboard-details-tag-status]");
  if (!status) return;
  status.textContent = message || "";
  status.dataset.error = isError ? "true" : "false";
}

function renderDesignDetailsTags(root) {
  const modal = dashboardModalQuery(root, "[data-dashboard-details-modal]");
  const product = root.__customHouseDetailsProduct;
  if (!modal || !product) return;
  const tags = Array.isArray(root.__customHouseDetailsTags) ? root.__customHouseDetailsTags : [];
  const list = modal.querySelector("[data-dashboard-details-tags]");
  const input = modal.querySelector("[data-dashboard-details-tag-input]");
  const add = modal.querySelector("[data-dashboard-details-tag-add]");
  const counter = modal.querySelector("[data-dashboard-details-tag-count]");
  const locked = String(product.status || "").toUpperCase() === "PENDING";
  if (list) {
    list.replaceChildren();
    tags.forEach((tag, index) => {
      const chip = document.createElement("span");
      chip.className = "ch-creator-content-editor__tag";
      chip.append(document.createTextNode(tag));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.disabled = locked;
      remove.setAttribute("aria-label", dashboardTranslate("creator_dashboard_extended.design_details_and_actions_remove_value_a1d41c", { dynamic: tag }));
      remove.textContent = "×";
      remove.addEventListener("click", () => {
        root.__customHouseDetailsTags.splice(index, 1);
        setDesignDetailsTagStatus(root, "");
        renderDesignDetailsTags(root);
        setDetailsSaveState(root);
      });
      chip.append(remove);
      list.append(chip);
    });
  }
  if (counter) counter.textContent = dashboardTranslate("creator_dashboard_extended.design_details_and_actions_value_5_tags_a1409c", { dynamic: tags.length });
  if (input) input.disabled = locked || tags.length >= 5;
  if (add) add.disabled = locked || tags.length >= 5;
}

function addDesignDetailsTag(root) {
  const input = dashboardModalQuery(root, "[data-dashboard-details-tag-input]");
  const tag = normalizeCreatorContentTagInput(input?.value);
  if (!tag) {
    setDesignDetailsTagStatus(root, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_enter_a_tag_first_64da8c"), true);
    return;
  }
  if ([...tag].length > 30 || /[<>]/u.test(tag)) {
    setDesignDetailsTagStatus(root, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_use_a_safe_tag_with_30_characters_or_1e5e5a"), true);
    return;
  }
  const tags = Array.isArray(root.__customHouseDetailsTags) ? root.__customHouseDetailsTags : [];
  if (tags.length >= 5) {
    setDesignDetailsTagStatus(root, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_you_can_add_up_to_5_tags_db7e83"), true);
    return;
  }
  if (tags.some((value) => value.toLocaleLowerCase() === tag.toLocaleLowerCase())) {
    setDesignDetailsTagStatus(root, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_that_tag_is_already_added_eae2df"), true);
    return;
  }
  tags.push(tag);
  root.__customHouseDetailsTags = tags;
  if (input) input.value = "";
  setDesignDetailsTagStatus(root, "");
  renderDesignDetailsTags(root);
  setDetailsSaveState(root);
}

function setDetailsSaveState(root) {
  const modal = dashboardModalQuery(root, "[data-dashboard-details-modal]");
  const save = modal?.querySelector("[data-dashboard-details-save]");
  const count = modal?.querySelector("[data-dashboard-details-count]");
  const titleError = modal?.querySelector("[data-dashboard-details-title-error]");
  const product = root.__customHouseDetailsProduct;
  if (!modal || !save || !product) return;
  const payload = creatorProductDetailsPayload(root);
  const title = payload.title.trim();
  const description = payload.description.trim();
  const changed =
    title !== String(product.title || "").trim() ||
    description !== String(product.description || "").trim() ||
    !creatorContentTagsMatch(payload.creatorContentTags, product.creatorContentTags);
  const valid = title.length >= 2 && title.length <= 120 && description.length <= 1000;
  if (count) count.textContent = String(description.length);
  if (titleError) {
    titleError.textContent =
      title && title.length < 2 ? dashboardTranslate("creator_dashboard_extended.design_details_and_actions_use_at_least_2_characters_a347ee") : "";
  }
  save.disabled = !changed || !valid || product.status === "PENDING";
}

function closeDesignDetailsModal(root, force = false) {
  const modal = dashboardModalQuery(root, "[data-dashboard-details-modal]");
  if (!modal || modal.hidden) return;
  const product = root.__customHouseDetailsProduct;
  if (!force && product) {
    const payload = creatorProductDetailsPayload(root);
    const changed =
      payload.title.trim() !== String(product.title || "").trim() ||
      payload.description.trim() !== String(product.description || "").trim() ||
      !creatorContentTagsMatch(payload.creatorContentTags, product.creatorContentTags);
    if (changed) {
      const discard = modal.querySelector("[data-dashboard-details-discard]");
      if (discard) {
        discard.hidden = false;
        discard.querySelector("[data-dashboard-details-keep-editing]")?.focus();
      }
      return;
    }
  }
  modal.querySelector("[data-dashboard-details-discard]")?.setAttribute("hidden", "");
  modal.hidden = true;
  unlockReviewModalScroll(root);
  root.__customHouseDetailsProduct = null;
  root.__customHouseDetailsTags = null;
  root.__customHouseDetailsReturnFocus?.focus?.();
  root.__customHouseDetailsReturnFocus = null;
}

function openDesignDetailsModal(root, product, sourceButton = null) {
  const modal = dashboardModalQuery(root, "[data-dashboard-details-modal]");
  if (!modal || !product) return;
  root.__customHouseDetailsProduct = product;
  root.__customHouseDetailsReturnFocus = sourceButton;
  const title = modal.querySelector("[data-dashboard-details-title]");
  const description = modal.querySelector("[data-dashboard-details-description]");
  const base = modal.querySelector("[data-dashboard-details-base]");
  const status = modal.querySelector("[data-dashboard-details-status]");
  const lock = modal.querySelector("[data-dashboard-details-lock]");
  const error = modal.querySelector("[data-dashboard-details-error]");
  const pending = product.status === "PENDING";
  root.__customHouseDetailsTags = Array.isArray(product.creatorContentTags)
    ? [...product.creatorContentTags].slice(0, 5)
    : [];
  if (title) {
    title.value = product.title || product.baseProductTitle || "";
    title.disabled = pending;
  }
  if (description) {
    description.value = product.description || "";
    description.disabled = pending;
  }
  if (base) base.textContent = product.baseProductTitle || dashboardTranslate("creator_dashboard_extended.base_products_and_submission_base_product_ba0721");
  if (status) status.textContent = creatorProductStatusLabel(product.status);
  if (lock) lock.hidden = !pending;
  if (error) {
    error.hidden = true;
    error.textContent = "";
  }
  const discard = modal.querySelector("[data-dashboard-details-discard]");
  if (discard) discard.hidden = true;
  setDesignDetailsTagStatus(root, "");
  renderDesignDetailsTags(root);
  void loadCreatorContentTagSuggestions(root);
  modal.hidden = false;
  lockReviewModalScroll(root);
  setDetailsSaveState(root);
  window.setTimeout(() => (pending ? modal.querySelector("[data-dashboard-details-close]") : title)?.focus(), 0);
}

function actionModalConfig(product, action) {
  const title = product?.title || product?.baseProductTitle || "this design";
  if (action === "delete") {
    return {
      eyebrow: dashboardTranslate("creator_dashboard_extended.design_actions_delete_design_6420fd"),
      title: dashboardTranslate("creator_dashboard_extended.design_actions_delete_design_83b58b"),
      description: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_value_will_be_permanently_deleted_this_cannot_be_a9098d", { dynamic: title }),
      confirm: dashboardTranslate("creator_dashboard_extended.design_actions_delete_design_6420fd"),
      destructive: true,
      toast: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_design_deleted_ad74da"),
    };
  }
  if (action === "archive") {
    return {
      eyebrow: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_archive_design_e7f274"),
      title: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_archive_value_3bdda0", { dynamic: title }),
      description: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_it_will_be_removed_from_your_public_collection_817552"),
      confirm: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_archive_design_e7f274"),
      destructive: true,
      toast: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_design_archived_c74db4"),
    };
  }
  if (action === "withdraw") {
    return {
      eyebrow: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_withdraw_design_6849c6"),
      title: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_withdraw_value_07748e", { dynamic: title }),
      description: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_this_will_cancel_the_pending_review_and_return_fd3cca"),
      confirm: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_withdraw_to_draft_ef711c"),
      destructive: false,
      toast: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_design_returned_to_draft_87d092"),
    };
  }
  return {
    eyebrow: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_restore_design_1cd070"),
    title: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_restore_value_2a95a5", { dynamic: title }),
    description: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_this_will_return_the_archived_design_to_draft_eec14d"),
    confirm: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_restore_to_draft_f2eddc"),
    destructive: false,
    toast: dashboardTranslate("creator_dashboard_extended.design_details_and_actions_design_restored_to_draft_897476"),
  };
}

function closeDesignActionModal(root, invokeCancel = false) {
  const cancelHandler = invokeCancel ? root.__customHouseActionCancelHandler : null;
  const modal = dashboardModalQuery(root, "[data-dashboard-action-modal]");
  if (modal) {
    modal.hidden = true;
    modal.classList.remove("ch-design-delete-modal--withdraw");
    modal.classList.remove("ch-design-delete-modal--delete");
    modal.querySelectorAll("[data-dashboard-withdraw-notice], [data-dashboard-delete-notice]").forEach((notice) => {
      notice.hidden = true;
    });
  }
  unlockReviewModalScroll(root);
  root.__customHouseActionHandler = null;
  root.__customHouseActionCancelHandler = null;
  root.__customHouseActionKind = "";
  root.__customHouseActionProduct = null;
  root.__customHouseActionName = "";
  root.__customHouseActionReturnFocus?.focus?.();
  root.__customHouseActionReturnFocus = null;
  cancelHandler?.();
}

function openDashboardActionModal(root, config, sourceButton = null) {
  const modal = dashboardModalQuery(root, "[data-dashboard-action-modal]");
  if (!modal || typeof config?.onConfirm !== "function") return;
  modal.classList.remove("ch-design-delete-modal--withdraw");
  modal.classList.remove("ch-design-delete-modal--delete");
  modal.querySelectorAll("[data-dashboard-withdraw-notice], [data-dashboard-delete-notice]").forEach((notice) => {
    notice.hidden = true;
  });
  root.__customHouseActionHandler = config.onConfirm;
  root.__customHouseActionCancelHandler =
    typeof config.onCancel === "function" ? config.onCancel : null;
  root.__customHouseActionKind = config.kind || "generic";
  root.__customHouseActionToast = config.toast || "";
  root.__customHouseActionReturnFocus = sourceButton;
  modal.querySelector("[data-dashboard-action-eyebrow]").textContent = config.eyebrow || dashboardTranslate("creator_dashboard_extended.design_details_and_actions_confirm_5dfa9d");
  modal.querySelector("[data-dashboard-action-title]").textContent = config.title || dashboardTranslate("creator_dashboard_extended.design_details_and_actions_continue_58c12b");
  modal.querySelector("[data-dashboard-action-description]").textContent =
    config.description || dashboardTranslate("creator_dashboard_extended.design_details_and_actions_please_confirm_this_action_e83805");
  const confirm = modal.querySelector("[data-dashboard-action-confirm]");
  if (confirm) {
    confirm.textContent = config.confirm || dashboardTranslate("creator_dashboard_extended.design_details_and_actions_confirm_5dfa9d");
    confirm.dataset.loadingLabel = config.loading || "Working...";
    confirm.classList.toggle("ch-design-delete-modal__confirm--safe", !config.destructive);
  }
  const cancel = modal.querySelector("[data-dashboard-action-cancel]");
  if (cancel) cancel.textContent = config.cancel || dashboardTranslate("creator_dashboard_extended.design_actions_cancel_2493f8");
  const error = modal.querySelector("[data-dashboard-action-error]");
  if (error) {
    error.hidden = true;
    error.textContent = "";
  }
  modal.hidden = false;
  lockReviewModalScroll(root);
  window.setTimeout(() => confirm?.focus(), 0);
}

function openDesignActionModal(root, product, action, sourceButton = null) {
  const modal = dashboardModalQuery(root, "[data-dashboard-action-modal]");
  if (!modal || !product || !action) return;
  const config = actionModalConfig(product, action);
  modal.classList.toggle("ch-design-delete-modal--withdraw", action === "withdraw");
  modal.classList.toggle("ch-design-delete-modal--delete", action === "delete");
  const withdrawNotice = modal.querySelector("[data-dashboard-withdraw-notice]");
  if (withdrawNotice) withdrawNotice.hidden = action !== "withdraw";
  const deleteNotice = modal.querySelector("[data-dashboard-delete-notice]");
  if (deleteNotice) deleteNotice.hidden = action !== "delete";
  root.__customHouseActionProduct = product;
  root.__customHouseActionHandler = null;
  root.__customHouseActionCancelHandler = null;
  root.__customHouseActionName = action;
  root.__customHouseActionToast = config.toast;
  root.__customHouseActionReturnFocus = sourceButton;
  modal.querySelector("[data-dashboard-action-eyebrow]").textContent = config.eyebrow;
  modal.querySelector("[data-dashboard-action-title]").textContent = config.title;
  modal.querySelector("[data-dashboard-action-description]").textContent = config.description;
  const confirm = modal.querySelector("[data-dashboard-action-confirm]");
  if (confirm) {
    confirm.textContent = config.confirm;
    confirm.classList.toggle("ch-design-delete-modal__confirm--safe", !config.destructive);
  }
  const cancel = modal.querySelector("[data-dashboard-action-cancel]");
  if (cancel) cancel.textContent = dashboardTranslate("creator_dashboard_extended.design_actions_cancel_2493f8");
  const error = modal.querySelector("[data-dashboard-action-error]");
  if (error) {
    error.hidden = true;
    error.textContent = "";
  }
  modal.hidden = false;
  lockReviewModalScroll(root);
  window.setTimeout(() => confirm?.focus(), 0);
}

function closeOpenDesignMenus(root, except = null) {
  root.querySelectorAll("[data-design-menu]").forEach((menu) => {
    if (menu === except) return;
    menu.hidden = true;
    const button = root.querySelector(`[data-design-menu-toggle="${menu.dataset.designMenu}"]`);
    button?.setAttribute("aria-expanded", "false");
  });
}

function bindMyDesignsUx(root) {
  if (root.__customHouseMyDesignsUxBound) return;
  root.__customHouseMyDesignsUxBound = true;
  let searchTimer = null;
  root.addEventListener("click", async (event) => {
    const filter = event.target.closest("[data-design-filter]");
    if (filter) {
      dashboardState(root).designFilter = filter.dataset.designFilter || "ACTIVE";
      const profile = root.querySelector("[data-dashboard-profile]");
      renderCreatorProducts(
        profile?.querySelector("[data-dashboard-creator-products]"),
        profile?.querySelector("[data-dashboard-creator-products-empty]"),
        dashboardState(root).creatorProducts || [],
      );
      return;
    }
    if (event.target.closest("[data-design-clear-search]")) {
      const state = dashboardState(root);
      state.designSearch = "";
      state.designFilter = "ACTIVE";
      const input = root.querySelector("[data-dashboard-design-search]");
      if (input) input.value = "";
      const profile = root.querySelector("[data-dashboard-profile]");
      renderCreatorProducts(
        profile?.querySelector("[data-dashboard-creator-products]"),
        profile?.querySelector("[data-dashboard-creator-products-empty]"),
        state.creatorProducts || [],
      );
      return;
    }
    const toggle = event.target.closest("[data-design-menu-toggle]");
    if (toggle) {
      const menu = root.querySelector(`[data-design-menu="${toggle.dataset.designMenuToggle}"]`);
      const nextHidden = !menu?.hidden ? true : false;
      closeOpenDesignMenus(root, menu);
      if (menu) menu.hidden = nextHidden;
      toggle.setAttribute("aria-expanded", String(!nextHidden));
      return;
    }
    if (!event.target.closest(".ch-design-menu")) closeOpenDesignMenus(root);
    const menuAction = event.target.closest("[data-design-menu-action]");
    if (menuAction) {
      closeOpenDesignMenus(root);
      const product = creatorProductById(root, menuAction.dataset.creatorProductId);
      const action = menuAction.dataset.designMenuAction;
      if (action === "details") openDesignDetailsModal(root, product, menuAction);
      else if (action === "submit" && product?.id) {
        openDesignReviewModal(root, product);
      }
      else openDesignActionModal(root, product, action, menuAction);
      return;
    }
    const directAction = event.target.closest("[data-design-direct-action]");
    if (directAction) {
      const product = creatorProductById(root, directAction.dataset.creatorProductId);
      if (directAction.dataset.designDirectAction === "review") {
        openDesignReviewModal(root, product);
      } else {
        openDesignActionModal(root, product, directAction.dataset.designDirectAction, directAction);
      }
    }
  });
  root.querySelector("[data-dashboard-design-search]")?.addEventListener("input", (event) => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => {
      dashboardState(root).designSearch = event.target.value || "";
      const profile = root.querySelector("[data-dashboard-profile]");
      renderCreatorProducts(
        profile?.querySelector("[data-dashboard-creator-products]"),
        profile?.querySelector("[data-dashboard-creator-products-empty]"),
        dashboardState(root).creatorProducts || [],
      );
    }, 240);
  });
  root.querySelector("[data-dashboard-design-sort]")?.addEventListener("change", (event) => {
    dashboardState(root).designSort = event.target.value || "updated";
    const profile = root.querySelector("[data-dashboard-profile]");
    renderCreatorProducts(
      profile?.querySelector("[data-dashboard-creator-products]"),
      profile?.querySelector("[data-dashboard-creator-products-empty]"),
      dashboardState(root).creatorProducts || [],
    );
  });
  dashboardModalQuery(root, "[data-dashboard-details-title]")?.addEventListener("input", () => setDetailsSaveState(root));
  dashboardModalQuery(root, "[data-dashboard-details-description]")?.addEventListener("input", () => setDetailsSaveState(root));
  dashboardModalQuery(root, "[data-dashboard-details-tag-add]")?.addEventListener("click", () => {
    addDesignDetailsTag(root);
  });
  dashboardModalQuery(root, "[data-dashboard-details-tag-input]")?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    addDesignDetailsTag(root);
  });
  dashboardModalQueryAll(root, "[data-dashboard-details-close]").forEach((button) => {
    button.addEventListener("click", () => closeDesignDetailsModal(root));
  });
  dashboardModalQuery(root, "[data-dashboard-details-keep-editing]")?.addEventListener("click", () => {
    const discard = dashboardModalQuery(root, "[data-dashboard-details-discard]");
    if (discard) discard.hidden = true;
    dashboardModalQuery(root, "[data-dashboard-details-title]")?.focus();
  });
  dashboardModalQuery(root, "[data-dashboard-details-discard-confirm]")?.addEventListener("click", () => {
    closeDesignDetailsModal(root, true);
  });
  dashboardModalQuery(root, "[data-dashboard-details-form]")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const product = root.__customHouseDetailsProduct;
    if (!product?.id) return;
    const save = dashboardModalQuery(root, "[data-dashboard-details-save]");
    const error = dashboardModalQuery(root, "[data-dashboard-details-error]");
    const state = dashboardState(root);
    const key = `details:${product.id}`;
    if (state.actionLoading.has(key)) return;
    state.actionLoading.add(key);
    const restoreButton = setActionLoading(save, "Saving...");
    try {
      const updated = await updateCreatorProductDetails(product.id, creatorProductDetailsPayload(root));
      updateCreatorProductInState(root, updated);
      restoreButton();
      if (save) {
        save.disabled = true;
        save.textContent = dashboardTranslate("creator_dashboard_extended.design_details_and_actions_updated_50769a");
      }
      window.setTimeout(() => {
        closeDesignDetailsModal(root, true);
        showCreatorToast(root, dashboardTranslate("creator_dashboard_extended.design_details_and_actions_design_details_updated_210e91"));
      }, 250);
    } catch (requestError) {
      if (error) {
        error.hidden = false;
        error.textContent =
          requestError instanceof Error ? requestError.message : dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_design_details_could_not_be_updated_b15464");
      }
      restoreButton();
      setDetailsSaveState(root);
    } finally {
      state.actionLoading.delete(key);
    }
  });
  dashboardModalQueryAll(root, "[data-dashboard-action-close]").forEach((button) => {
    button.addEventListener("click", () => closeDesignActionModal(root, true));
  });
  dashboardModalQuery(root, "[data-dashboard-action-confirm]")?.addEventListener("click", async (event) => {
    if (typeof root.__customHouseActionHandler === "function") {
      const state = dashboardState(root);
      const key = root.__customHouseActionKind || "generic";
      if (state.actionLoading.has(key)) return;
      state.actionLoading.add(key);
      const restoreButton = setActionLoading(
        event.currentTarget,
        event.currentTarget.dataset.loadingLabel || "Working...",
      );
      const error = dashboardModalQuery(root, "[data-dashboard-action-error]");
      try {
        await root.__customHouseActionHandler();
        const toast = root.__customHouseActionToast;
        closeDesignActionModal(root);
        if (toast) showDashboardToast(root, toast, "success");
      } catch (requestError) {
        if (error) {
          error.hidden = false;
          error.textContent =
            requestError instanceof Error ? requestError.message : dashboardTranslate("creator_dashboard_extended.design_details_and_actions_action_could_not_be_completed_4d3c31");
        }
      } finally {
        restoreButton();
        state.actionLoading.delete(key);
      }
      return;
    }
    const product = root.__customHouseActionProduct;
    const action = root.__customHouseActionName;
    if (!product?.id || !action) return;
    const state = dashboardState(root);
    const key = `${action}:${product.id}`;
    if (state.actionLoading.has(key)) return;
    state.actionLoading.add(key);
    const label =
      action === "archive" ? dashboardTranslate("creator_dashboard_extended.design_details_and_actions_archiving_3ce711") :
      action === "delete" ? dashboardTranslate("creator_dashboard_extended.design_details_and_actions_deleting_083727") :
      action === "withdraw" ? dashboardTranslate("creator_dashboard_extended.design_details_and_actions_withdrawing_f8dc2d") :
      "Restoring...";
    const restoreButton = setActionLoading(event.currentTarget, label);
    const error = dashboardModalQuery(root, "[data-dashboard-action-error]");
    try {
      const result = await performCreatorProductAction(product.id, action);
      if (action === "delete" && result?.deleted) {
        removeCreatorProductFromState(root, product.id);
      } else if (result?.product) {
        updateCreatorProductInState(root, result.product);
      }
      closeDesignActionModal(root);
      showCreatorToast(root, root.__customHouseActionToast || dashboardTranslate("creator_dashboard_extended.design_details_and_actions_design_updated_3b6ba4"));
    } catch (requestError) {
      if (error) {
        error.hidden = false;
        error.textContent =
          requestError instanceof Error ? requestError.message : dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_design_action_could_not_be_completed_81ebd7");
      }
    } finally {
      restoreButton();
      state.actionLoading.delete(key);
    }
  });
  document.addEventListener("click", (event) => {
    if (!root.contains(event.target)) closeOpenDesignMenus(root);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeOpenDesignMenus(root);
    const details = dashboardModalQuery(root, "[data-dashboard-details-modal]");
    const action = dashboardModalQuery(root, "[data-dashboard-action-modal]");
    if (details && !details.hidden) closeDesignDetailsModal(root);
    if (action && !action.hidden) closeDesignActionModal(root, true);
  });
}

function initials(name) {
  return String(name || "S")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "S";
}

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function titleCaseStatus(status) {
  return String(status || "Draft")
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function creatorProductStatusLabel(status) {
  const value = String(status || "DRAFT").toUpperCase();
  if (value === "PENDING") return dashboardTranslate("creator_dashboard_extended.account_pending_review_887099");
  if (value === "REJECTED") return dashboardTranslate("creator_dashboard_extended.account_needs_changes_9a95fc");
  return titleCaseStatus(value);
}

function referralFor(referralCode) {
  const code = String(referralCode || "").trim();
  if (!code) return { code: "", url: "" };
  return {
    code,
    url: `${window.location.origin}/?ref=${encodeURIComponent(code)}`,
  };
}

function firstProfileLink(value) {
  const input = String(value || "").trim();
  if (!input) return "";
  try {
    const parsed = JSON.parse(input);
    if (Array.isArray(parsed)) {
      return parsed.find((item) => typeof item === "string" && item.startsWith("https://")) || "";
    }
  } catch {
    // Plain text values are normalized below.
  }
  return input
    .split(/[\s,\r\n]+/)
    .map((item) => item.trim())
    .find((item) => item.startsWith("https://")) || "";
}

function accountValue(value, fallback = dashboardTranslate("creator_dashboard_extended.account_not_provided_0f9d44")) {
  const text = String(value ?? "").trim();
  return text || fallback;
}

function setAccountText(profile, selector, value, fallback) {
  const node = profile.querySelector(selector);
  if (node) node.textContent = accountValue(value, fallback);
}

function setAccountLink(profile, selector, url, label) {
  const node = profile.querySelector(selector);
  if (!node) return;
  const safeUrl = String(url || "").trim();
  node.textContent = accountValue(label || safeUrl);
  if (safeUrl?.startsWith("https://") || safeUrl?.startsWith("/")) {
    node.href = safeUrl;
    node.hidden = false;
  } else {
    node.removeAttribute("href");
    node.hidden = false;
  }
}

function renderAccountDetails(profile, root, data, displayName, portfolioUrl, collectionUrl) {
  const statusLabel =
    data.status === "APPROVED" ? dashboardTranslate("creator_dashboard_extended.account_approved_creator_30d25f") : titleCaseStatus(data.status || "APPROVED");
  const collectionLabel = data.collection?.publicHandle
    ? dashboardTranslate("creator_dashboard_extended.account_value_designs_e9f3ff", { dynamic: displayName })
    : dashboardTranslate("creator_dashboard_extended.account_not_provided_0f9d44");
  setAccountText(profile, "[data-dashboard-account-display-name]", displayName);
  setAccountText(profile, "[data-dashboard-account-summary-name]", displayName);
  setAccountText(profile, "[data-dashboard-account-legal-name]", data.legalName);
  setAccountText(profile, "[data-dashboard-account-email]", data.email || root.dataset.shopifyEmail);
  setAccountText(profile, "[data-dashboard-account-city]", data.city);
  setAccountText(profile, "[data-dashboard-account-country]", data.country);
  setAccountText(profile, "[data-dashboard-account-handle]", data.handle);
  setAccountText(profile, "[data-dashboard-account-status]", statusLabel);
  setAccountText(profile, "[data-dashboard-account-summary-status]", statusLabel);
  setAccountText(
    profile,
    "[data-dashboard-account-terms]",
    data.termsAccepted ? dashboardTranslate("creator_dashboard_extended.account_accepted_ba330e") : dashboardTranslate("creator_dashboard_extended.account_not_accepted_e745ef"),
  );
  setAccountText(profile, "[data-dashboard-account-collection-name]", collectionLabel);
  setAccountLink(profile, "[data-dashboard-account-portfolio]", portfolioUrl, portfolioUrl ? portfolioUrl.replace(/^https?:\/\//, "") : dashboardTranslate("creator_dashboard_extended.account_not_provided_0f9d44"));
  setAccountLink(profile, "[data-dashboard-account-collection]", collectionUrl, collectionUrl ? collectionUrl.replace(/^https?:\/\//, "") : dashboardTranslate("creator_dashboard_extended.account_not_provided_0f9d44"));
  setAccountLink(profile, "[data-dashboard-account-handle-link]", collectionUrl, data.handle ? `${window.location.host}/${data.handle}` : "");
  setAccountLink(profile, "[data-dashboard-account-summary-collection]", collectionUrl, collectionLabel);
  setAccountLink(profile, "[data-dashboard-account-learn-more]", collectionUrl, dashboardTranslate("creator_dashboard_extended.account_learn_more_about_your_profile_0aaf51"));
  setAccountText(profile, "[data-dashboard-account-bio]", data.bio);
}

function profileUpdateValues(root, data = {}) {
  const legalName = data.legalName || "";
  const displayName = data.displayName || "";
  const bio = data.bio || "";
  const socialUrl = firstProfileLink(data.socialLinksJson) || data.portfolioUrl || "";
  const termsAgreement = data.termsAccepted === true ? "true" : "";
  return {
    "first name": root.dataset.shopifyFirstName || "",
    "last name": root.dataset.shopifyLastName || "",
    "creator display name": displayName,
    "creator_display_name_1": displayName,
    "legal name": legalName,
    "legal_name": legalName,
    country: data.country || "",
    "email address": data.email || root.dataset.shopifyEmail || "",
    email: data.email || root.dataset.shopifyEmail || "",
    city: data.city || "",
    "short creator bio": bio,
    "short_creator_bio": bio,
    "creator bio": bio,
    bio,
    "social/portfolio url": socialUrl,
    "socialportfolio_url": socialUrl,
    "social portfolio url": socialUrl,
    "portfolio url": socialUrl,
    primaryPlatform: data.primaryPlatform || "",
    primaryProfileUrl: data.primaryProfileUrl || "",
    socialLinks: (() => {
      try {
        return JSON.parse(data.socialLinksJson || "[]").filter(Boolean).join("\n");
      } catch {
        return "";
      }
    })(),
    "terms agreement": termsAgreement,
    "terms_agreement": termsAgreement,
    "terms accepted": termsAgreement,
  };
}

function profileUpdateFieldPlan(values) {
  return [
    { aliases: ["first name", "firstname"], value: values["first name"] },
    { aliases: ["last name", "lastname"], value: values["last name"] },
    {
      aliases: ["creator display name", "creator_display_name_1", "creatordisplayname"],
      value: values["creator_display_name_1"],
    },
    { aliases: ["legal name", "legal_name", "legalname"], value: values["legal_name"] },
    { aliases: ["country"], value: values.country },
    { aliases: ["email address", "email"], value: values["email address"] },
    { aliases: ["city"], value: values.city },
    {
      aliases: ["creator profile photo", "creator_profile_photo_1", "profile photo"],
      value: "",
      skip: true,
    },
    {
      aliases: ["short creator bio", "short_creator_bio", "creator bio", "bio"],
      value: values["short_creator_bio"],
    },
    {
      aliases: ["social/portfolio url", "socialportfolio_url", "social portfolio url", "portfolio url"],
      value: values["socialportfolio_url"],
    },
    {
      aliases: ["terms agreement", "terms_agreement", "terms accepted"],
      value: values["terms_agreement"],
    },
  ];
}

function normalizeFieldText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

function nearbyFieldText(field) {
  const pieces = [];
  let node = field;
  for (let depth = 0; depth < 4 && node; depth += 1) {
    const previous = node.previousElementSibling;
    if (previous) {
      pieces.push(previous.getAttribute("data-field"));
      pieces.push(previous.getAttribute("data-key"));
      pieces.push(previous.getAttribute("data-name"));
      if (/label/i.test(previous.tagName) || previous.matches("[class*='label'], [class*='title']")) {
        pieces.push(previous.textContent);
      }
    }
    const parent = node.parentElement;
    if (parent) {
      pieces.push(
        parent.getAttribute("data-field"),
        parent.getAttribute("data-key"),
        parent.getAttribute("data-name"),
      );
      const parentPrevious = parent.previousElementSibling;
      if (parentPrevious) {
        pieces.push(parentPrevious.getAttribute("data-field"));
        pieces.push(parentPrevious.getAttribute("data-key"));
        pieces.push(parentPrevious.getAttribute("data-name"));
        if (/label/i.test(parentPrevious.tagName) || parentPrevious.matches("[class*='label'], [class*='title']")) {
          pieces.push(parentPrevious.textContent);
        }
      }
    }
    node = parent;
  }
  return pieces.filter(Boolean).join(" ");
}

function fieldLabelText(field) {
  const id = field.id;
  const escapedId =
    id && typeof CSS !== "undefined" && typeof CSS.escape === "function"
      ? CSS.escape(id)
      : id?.replace(/"/g, '\\"');
  const label = escapedId ? document.querySelector(`label[for="${escapedId}"]`) : null;
  const closest = field.closest("label, .cf-field, [class*='field'], [data-field], [data-key], [data-name]");
  return [
    label?.textContent,
    closest?.tagName === "LABEL" ? closest.textContent : null,
    closest?.getAttribute("data-field"),
    closest?.getAttribute("data-key"),
    closest?.getAttribute("data-name"),
    nearbyFieldText(field),
    field.getAttribute("aria-label"),
    field.getAttribute("placeholder"),
    field.getAttribute("data-field"),
    field.getAttribute("data-key"),
    field.getAttribute("data-name"),
    field.id,
    field.name,
  ]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function fieldIdentityText(field) {
  return [
    field.name,
    field.id,
    field.getAttribute("data-field"),
    field.getAttribute("data-key"),
    field.getAttribute("data-name"),
  ]
    .filter(Boolean)
    .join(" ");
}

function fieldMatchesValue(label, key, field) {
  const spacedKey = key.replace(/_/g, " ");
  const identity = field ? normalizeFieldText(fieldIdentityText(field)) : "";
  const normalizedKey = normalizeFieldText(key);
  const normalizedSpacedKey = normalizeFieldText(spacedKey);
  if (identity && (identity === normalizedKey || identity.includes(normalizedKey))) {
    return true;
  }
  return (
    label.includes(key) ||
    label.includes(spacedKey) ||
    normalizeFieldText(label).includes(normalizedKey) ||
    normalizeFieldText(label).includes(normalizedSpacedKey)
  );
}

function findPlanEntry(plan, alias) {
  return plan.find((entry) => entry.aliases.includes(alias));
}

function setNativeFieldValue(field, value, force = false) {
  if (!value || !field || field.type === "file" || field.type === "hidden") return false;
  if (field.type === "checkbox" || field.type === "radio") {
    const shouldCheck = /^(true|yes|1|on|accepted)$/i.test(String(value).trim());
    if (!force && field.checked === shouldCheck) return false;
    field.checked = shouldCheck;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new Event("change", { bubbles: true }));
    field.dispatchEvent(new Event("blur", { bubbles: true }));
    return true;
  }
  if (field.tagName === "SELECT") {
    const normalizedValue = String(value).trim().toLowerCase();
    const option = Array.from(field.options || []).find(
      (item) =>
        String(item.value || "").trim().toLowerCase() === normalizedValue ||
        String(item.textContent || "").trim().toLowerCase() === normalizedValue,
    );
    if (option) value = option.value;
  }
  if (!force && String(field.value || "").trim()) return false;
  const previousValue = field.value;
  const prototype = Object.getPrototypeOf(field);
  const descriptor = Object.getOwnPropertyDescriptor(prototype, "value");
  if (descriptor?.set) {
    descriptor.set.call(field, value);
  } else {
    field.value = value;
  }
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.dispatchEvent(new Event("change", { bubbles: true }));
  field.dispatchEvent(new Event("blur", { bubbles: true }));
  return previousValue !== value || force;
}

// eslint-disable-next-line no-unused-vars
function hydrateProfileUpdateForm(root, data, options = {}) {
  const wrap = root.querySelector("[data-dashboard-profile-form-wrap]");
  if (!wrap) return;
  const values = options.values || profileUpdateValues(root, data);
  const plan = profileUpdateFieldPlan(values);
  const fields = Array.from(wrap.querySelectorAll("input, textarea, select")).filter(
    (field) => field.type !== "hidden",
  );
  const matchedFields = new Set();
  fields.forEach((field) => {
    const label = fieldLabelText(field);
    const match = plan.find((entry) =>
      !entry.skip && entry.aliases.some((key) => fieldMatchesValue(label, key, field)),
    );
    if (!match) return;
    if (setNativeFieldValue(field, match.value, Boolean(options.force))) matchedFields.add(field);
  });

  const bioEntry = findPlanEntry(plan, "short_creator_bio");
  const socialEntry = findPlanEntry(plan, "socialportfolio_url");
  const termsEntry = findPlanEntry(plan, "terms_agreement");
  const textareas = fields.filter((field) => field.tagName === "TEXTAREA");
  const bioField =
    textareas.find((field) => !matchedFields.has(field) && fieldLabelText(field).includes("bio")) ||
    textareas.at(-1);
  if (bioEntry && bioField && setNativeFieldValue(bioField, bioEntry.value, Boolean(options.force))) {
    matchedFields.add(bioField);
  }

  const bioIndex = bioField ? fields.indexOf(bioField) : -1;
  const socialField =
    fields.find((field) => {
      if (matchedFields.has(field) || field.type === "file" || field.type === "checkbox" || field.type === "radio") {
        return false;
      }
      const label = fieldLabelText(field);
      return /social|portfolio|url/.test(label) || field.type === "url";
    }) ||
    fields.find((field, index) => {
      if (index <= bioIndex || matchedFields.has(field)) return false;
      return field.tagName !== "TEXTAREA" && field.type !== "file" && field.type !== "checkbox" && field.type !== "radio";
    });
  if (socialEntry && socialField && setNativeFieldValue(socialField, socialEntry.value, Boolean(options.force))) {
    matchedFields.add(socialField);
  }

  const termsField =
    fields.find((field) => {
      if (field.type !== "checkbox" && field.type !== "radio") return false;
      return /terms|agreement|accept/.test(fieldLabelText(field));
    }) ||
    fields.filter((field) => field.type === "checkbox" || field.type === "radio").at(-1);
  if (termsEntry && termsField && setNativeFieldValue(termsField, termsEntry.value, Boolean(options.force))) {
    matchedFields.add(termsField);
  }

  fields.forEach((field, index) => {
    if (matchedFields.has(field)) return;
    const entry = plan[index];
    if (!entry || entry.skip || field.type === "file") return;
    setNativeFieldValue(field, entry.value, Boolean(options.force));
  });
}

// eslint-disable-next-line no-unused-vars
function readProfileUpdateFormValues(root) {
  const submittedValues = profileUpdateValues(root, {});
  const plan = profileUpdateFieldPlan(submittedValues);
  const wrap = dashboardModalQuery(root, "[data-dashboard-profile-form-wrap]");
  wrap?.querySelectorAll("input, textarea, select").forEach((field, index) => {
    if (field.type === "file" || field.type === "hidden") return;
    const label = fieldLabelText(field);
    const match =
      plan.find((entry) => entry.aliases.some((key) => fieldMatchesValue(label, key, field))) ||
      plan[index];
    if (!match || match.skip) return;
    const value = field.type === "checkbox" ? (field.checked ? "true" : "") : field.value;
    if (String(value || "").trim()) {
      match.aliases.forEach((key) => {
        submittedValues[key] = value;
      });
    }
  });
  return {
    displayName: submittedValues["creator_display_name_1"],
    legalName: submittedValues["legal_name"],
    country: submittedValues.country,
    city: submittedValues.city,
    bio: submittedValues["short_creator_bio"],
    portfolioUrl: submittedValues["socialportfolio_url"],
    termsAccepted: submittedValues["terms_agreement"],
    values: submittedValues,
  };
}

function setProfileField(form, name, value) {
  const field = form?.querySelector(`[data-profile-field="${name}"]`);
  if (!field) return;
  if (field.type === "checkbox") {
    field.checked = /^(true|yes|1|on|accepted)$/i.test(String(value || ""));
    return;
  }
  field.value = value || "";
}

function updateNativeProfileModalSummary(root, values = {}, data = {}) {
  const displayName =
    values["creator_display_name_1"] ||
    data.displayName ||
    data.legalName ||
    [root.dataset.shopifyFirstName, root.dataset.shopifyLastName].filter(Boolean).join(" ") ||
    dashboardTranslate("creator_dashboard_extended.account_creator_c48ab2");
  const creatorInitials = initials(displayName);
  dashboardModalQueryAll(root, "[data-profile-modal-avatar-initials], [data-profile-modal-sidebar-initials]").forEach((item) => {
    item.textContent = creatorInitials;
    item.hidden = false;
  });
  const modalImages = [
    dashboardModalQuery(root, "[data-profile-modal-avatar-image]"),
    dashboardModalQuery(root, "[data-profile-modal-sidebar-image]"),
  ];
  modalImages.forEach((image) => {
    if (!image) return;
    const loaded = showProfileImage(image, data.profileImageUrl, `${displayName} profile`);
    if (!loaded) image.hidden = true;
  });
  if (data.profileImageUrl?.startsWith("https://")) {
    dashboardModalQueryAll(root, "[data-profile-modal-avatar-initials], [data-profile-modal-sidebar-initials]").forEach((item) => {
      item.hidden = true;
    });
  }
  dashboardModalQueryAll(root, "[data-profile-modal-avatar], [data-profile-modal-sidebar-avatar]").forEach((item) => {
    item.setAttribute("aria-label", dashboardTranslate("creator_dashboard_extended.account_value_profile_picture_d71564", { dynamic: displayName }));
  });
  const summaryName = dashboardModalQuery(root, "[data-profile-modal-summary-name]");
  if (summaryName) summaryName.textContent = displayName;
  const collectionName = dashboardModalQuery(root, "[data-profile-modal-summary-collection]");
  if (collectionName) {
    collectionName.textContent = data.collection?.displayName || dashboardTranslate("creator_dashboard_extended.account_value_designs_e9f3ff", { dynamic: displayName });
  }
  const collectionLink = dashboardModalQuery(root, "[data-dashboard-modal-collection-link]");
  if (collectionLink) {
    const href = data.collectionUrl || "/apps/customhouse/creators";
    collectionLink.href = href;
  }
  const termsAccepted = /^(true|yes|1|on|accepted)$/i.test(String(values["terms_agreement"] || ""));
  const filled = [
    values["creator_display_name_1"],
    values["legal_name"],
    values.email || values["email address"],
    values.city,
    values.country,
    values["short_creator_bio"],
    values["socialportfolio_url"],
    termsAccepted ? "accepted" : "",
  ].filter((value) => String(value || "").trim()).length;
  const percent = Math.max(10, Math.round((filled / 8) * 100));
  const progress = dashboardModalQuery(root, "[data-profile-modal-progress]");
  const progressLabel = dashboardModalQuery(root, "[data-profile-modal-progress-label]");
  if (progress) progress.value = percent;
  if (progressLabel) progressLabel.textContent = `${percent}%`;
}

function hydrateNativeProfileForm(root, data = {}) {
  const form = dashboardModalQuery(root, "[data-dashboard-profile-update-form]");
  if (!form) return;
  const values = profileUpdateValues(root, data);
  setProfileField(form, "displayName", values["creator_display_name_1"]);
  setProfileField(form, "legalName", values["legal_name"]);
  setProfileField(form, "email", values.email || values["email address"]);
  setProfileField(form, "city", values.city);
  setProfileField(form, "country", values.country);
  setProfileField(form, "portfolioUrl", values["socialportfolio_url"]);
  setProfileField(form, "primaryPlatform", data.primaryPlatform || "");
  setProfileField(form, "primaryProfileUrl", data.primaryProfileUrl || "");
  setProfileField(form, "socialLinks", values.socialLinks);
  setProfileField(form, "bio", values["short_creator_bio"]);
  setProfileField(form, "termsAccepted", values["terms_agreement"]);
  updateNativeProfileModalSummary(root, values, data);
}

function nativeProfilePayload(form) {
  const data = new FormData(form);
  return {
    displayName: String(data.get("displayName") || ""),
    legalName: String(data.get("legalName") || ""),
    city: String(data.get("city") || ""),
    country: String(data.get("country") || ""),
    portfolioUrl: String(data.get("portfolioUrl") || ""),
    primaryPlatform: String(data.get("primaryPlatform") || ""),
    primaryProfileUrl: String(data.get("primaryProfileUrl") || ""),
    socialLinks: String(data.get("socialLinks") || "")
      .split(/[\r\n,]+/)
      .map((value) => value.trim())
      .filter(Boolean),
    bio: String(data.get("bio") || ""),
    termsAccepted: data.get("termsAccepted") === "on",
  };
}

function bindProfileUpdateModal(root, refreshDashboard, getDashboardData) {
  const modal = dashboardModalQuery(root, "[data-dashboard-profile-modal]");
  const message = dashboardModalQuery(root, "[data-dashboard-profile-modal-message]");
  const form = dashboardModalQuery(root, "[data-dashboard-profile-update-form]");
  const triggers = root.querySelectorAll(
    "[data-dashboard-edit-profile], [data-dashboard-edit-profile-icon]",
  );
  const closeButtons = dashboardModalQueryAll(root, "[data-dashboard-profile-modal-close]");

  const close = () => {
    if (modal) modal.hidden = true;
    unlockReviewModalScroll(root);
  };

  const open = () => {
    if (message) {
      message.hidden = true;
      message.textContent = "";
    }
    hydrateNativeProfileForm(root, getDashboardData?.() || {});
    if (modal) modal.hidden = false;
    lockReviewModalScroll(root);
    if (typeof refreshDashboard === "function") {
      void refreshDashboard({ quiet: true }).then(() => {
        hydrateNativeProfileForm(root, getDashboardData?.() || {});
      });
    }
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      open();
    });
  });
  closeButtons.forEach((button) => button.addEventListener("click", close));
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    if (message) {
      message.hidden = true;
      message.textContent = "";
    }
    if (button) {
      button.disabled = true;
      button.dataset.originalLabel ||= button.textContent || dashboardTranslate("creator_dashboard_extended.account_update_account_2a4f48");
      button.textContent = dashboardTranslate("creator_dashboard_extended.account_updating_140a14");
    }
    try {
      await saveProfileUpdate(nativeProfilePayload(form));
      if (typeof refreshDashboard === "function") {
        await refreshDashboard({ quiet: true });
      }
      if (message) {
        message.hidden = false;
        message.textContent = dashboardTranslate("creator_dashboard_extended.account_profile_details_updated_77a507");
      }
      window.setTimeout(close, 650);
    } catch {
      if (message) {
        message.hidden = false;
        message.textContent = dashboardTranslate("creator_dashboard_extended.account_profile_details_could_not_be_updated_please_check_aa474d");
      }
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = button.dataset.originalLabel || dashboardTranslate("creator_dashboard_extended.account_update_account_2a4f48");
      }
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) close();
  });
}

function bindCreatorAccountDeactivation(root, refreshDashboard) {
  const button = root.querySelector("[data-dashboard-deactivate-creator]");
  if (!button || button.dataset.bound === "true") return;
  button.dataset.bound = "true";
  button.addEventListener("click", async () => {
    const confirmation = window.prompt(dashboardTranslate("creator_dashboard.deactivate_confirmation"));
    if (confirmation !== "DEACTIVATE") return;
    const restore = setActionLoading(button, dashboardTranslate("creator_dashboard.deactivating"));
    try {
      await deactivateCreatorAccount();
      await refreshDashboard?.();
    } catch (error) {
      restore();
      showDashboardToast(
        root,
        error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.account_creator_account_could_not_be_deactivated_df061e"),
        "error",
      );
    }
  });
}

function bindCreatorNotifications(root) {
  const wrap = root.querySelector("[data-dashboard-notifications]");
  const toggle = wrap?.querySelector("[data-dashboard-notification-toggle]");
  const panel = wrap?.querySelector("[data-dashboard-notification-panel]");
  if (!wrap || !toggle || !panel || wrap.dataset.bound === "true") return;
  wrap.dataset.bound = "true";
  const close = () => {
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    panel.hidden = !panel.hidden;
    toggle.setAttribute("aria-expanded", String(!panel.hidden));
  });
  wrap.querySelector("[data-dashboard-notification-close]")?.addEventListener("click", close);
  document.addEventListener("click", (event) => {
    if (!panel.hidden && !wrap.contains(event.target)) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) close();
  });
}

function creatorNotificationTimestamp(product) {
  const status = String(product?.status || "").toUpperCase();
  return (
    (status === "PUBLISHED" && product.publishedAt) ||
    (status === "PENDING" && product.submittedAt) ||
    product?.updatedAt ||
    product?.createdAt ||
    null
  );
}

function creatorProductNotification(product) {
  const status = String(product?.status || "DRAFT").toUpperCase();
  const title = product?.title || product?.baseProductTitle || dashboardTranslate("creator_dashboard_extended.design_review_creator_product_e9b688");
  const label = creatorProductStatusLabel(status);
  const timestamp = creatorNotificationTimestamp(product);
  const messages = {
    DRAFT: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_draft_saved_finish_the_design_and_submit_it_a13858"),
    PENDING: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_submitted_for_admin_review_we_ll_update_you_03f9fa"),
    REJECTED: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_needs_changes_open_the_product_to_review_feedback_761ada"),
    PUBLISHED: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_published_and_available_in_your_customhouse_collection_fa5415"),
    ARCHIVED: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_archived_restore_it_if_you_want_to_continue_8f2630"),
  };
  return {
    key: `product-${product?.id || title}-${status}`,
    title: `${label}: ${title}`,
    body: messages[status] || dashboardTranslate("creator_dashboard.product_status_updated"),
    time: timestamp ? designRelativeDate({ updatedAt: timestamp }) : dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_updated_recently_0c6177"),
    sortTime: new Date(timestamp || product?.updatedAt || product?.createdAt || 0).getTime(),
    tone: status.toLowerCase(),
  };
}

function buildCreatorNotifications(root) {
  const state = dashboardState(root);
  const creator = state.creatorView || {};
  const notifications = [];
  if (String(creator.status || "").toUpperCase() === "APPROVED") {
    notifications.push({
      key: "creator-approved",
      title: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_creator_account_approved_0272e3"),
      body: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_you_can_create_products_publish_approved_designs_and_f69c4b"),
      time: creator.approvedAt ? dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_approved_value_345af7", { dynamic: formatDate(creator.approvedAt) }) : dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_ready_now_2f9075"),
      sortTime: new Date(creator.approvedAt || creator.updatedAt || Date.now()).getTime(),
      tone: "approved",
    });
  }
  (state.creatorProducts || [])
    .map(creatorProductNotification)
    .sort((a, b) => b.sortTime - a.sortTime)
    .slice(0, 4)
    .forEach((item) => notifications.push(item));
  return notifications.slice(0, 5);
}

function renderCreatorNotifications(root) {
  const wrap = root.querySelector("[data-dashboard-notifications]");
  const list = wrap?.querySelector("[data-dashboard-notification-list]");
  const empty = wrap?.querySelector("[data-dashboard-notification-empty]");
  const toggle = wrap?.querySelector("[data-dashboard-notification-toggle]");
  if (!wrap || !list || !empty) return;
  const notifications = buildCreatorNotifications(root);
  list.replaceChildren();
  empty.hidden = notifications.length > 0;
  if (toggle) toggle.dataset.hasUnread = notifications.length > 0 ? "true" : "false";
  notifications.forEach((item) => {
    const article = document.createElement("article");
    article.className = "customhouse-notification-item";
    article.dataset.notificationTone = item.tone || "neutral";
    const marker = document.createElement("span");
    marker.className = "customhouse-notification-item__marker";
    marker.setAttribute("aria-hidden", "true");
    const content = document.createElement("div");
    const title = document.createElement("strong");
    const body = document.createElement("p");
    const time = document.createElement("small");
    title.textContent = item.title;
    body.textContent = item.body;
    time.textContent = item.time;
    content.append(title, body, time);
    article.append(marker, content);
    list.append(article);
  });
}

function collectionBannerData(data = {}) {
  const collection = data.collection || {};
  return {
    bannerImageUrl: collection.bannerImageUrl || null,
    bannerTitle: collection.bannerTitle || "",
    bannerSubtitle: collection.bannerSubtitle || "",
    bannerUpdatedAt: collection.bannerUpdatedAt || null,
  };
}

function formatBannerUpdatedAt(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return dashboardTranslate("creator_dashboard_extended.products_updated_value_60732f", { dynamic: date.toLocaleDateString(undefined, { month: "short", day: "numeric" }) });
}

function setBannerMessage(message, text, tone = "neutral", persist = true) {
  if (!message) return;
  message.textContent = text || "";
  message.dataset.tone = tone;
  message.dataset.persist = persist ? "true" : "false";
  message.hidden = !text;
}

function renderCollectionBannerPreview(root, banner) {
  const image = root.querySelector("[data-dashboard-banner-preview-image]");
  const empty = root.querySelector("[data-dashboard-banner-preview-empty]");
  const title = root.querySelector("[data-dashboard-banner-preview-title]");
  const subtitle = root.querySelector("[data-dashboard-banner-preview-subtitle]");
  const uploadLabel = root.querySelector("[data-dashboard-banner-upload-label]");
  const selected = root.querySelector("[data-dashboard-banner-selected]");
  const updated = root.querySelector("[data-dashboard-banner-updated]");
  const hasImage = banner.bannerImageUrl?.startsWith("https://") || banner.bannerImageUrl?.startsWith("blob:");
  if (image) {
    image.hidden = !hasImage;
    if (hasImage) {
      image.src = banner.bannerImageUrl;
      image.alt = banner.bannerTitle || dashboardTranslate("creator_dashboard_extended.account_collection_banner_preview_4bfe93");
    }
  }
  if (empty) empty.hidden = hasImage;
  if (title) {
    title.textContent = banner.bannerTitle || "";
    title.hidden = !banner.bannerTitle;
  }
  if (subtitle) {
    subtitle.textContent = banner.bannerSubtitle || "";
    subtitle.hidden = !banner.bannerSubtitle;
  }
  if (uploadLabel) uploadLabel.textContent = hasImage ? dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_change_image_fefd84") : dashboardTranslate("creator_dashboard_extended.account_upload_banner_7befee");
  if (selected && !selected.textContent) selected.hidden = true;
  if (updated) {
    const label = formatBannerUpdatedAt(banner.bannerUpdatedAt);
    updated.textContent = label;
    updated.hidden = !label;
  }
}

function hydrateCollectionBannerManager(root, data = {}) {
  const banner = collectionBannerData(data);
  const form = root.querySelector("[data-dashboard-banner-form]");
  const title = root.querySelector("[data-dashboard-banner-title]");
  const subtitle = root.querySelector("[data-dashboard-banner-subtitle]");
  const remove = root.querySelector("[data-dashboard-banner-remove]");
  const message = root.querySelector("[data-dashboard-banner-message]");
  if (title && document.activeElement !== title) title.value = banner.bannerTitle;
  if (subtitle && document.activeElement !== subtitle) subtitle.value = banner.bannerSubtitle;
  if (form) form.dataset.hasBanner = String(Boolean(banner.bannerImageUrl));
  if (remove) {
    remove.hidden = !banner.bannerImageUrl;
    remove.disabled = !banner.bannerImageUrl;
  }
  if (message && message.dataset.persist !== "true") setBannerMessage(message, "", "neutral", false);
  renderCollectionBannerPreview(root, banner);
}

function bindCollectionBannerManager(root, refreshDashboard, getDashboardData) {
  if (root.__customHouseCollectionBannerBound) return;
  root.__customHouseCollectionBannerBound = true;
  const form = root.querySelector("[data-dashboard-banner-form]");
  const input = root.querySelector("[data-dashboard-banner-input]");
  const title = root.querySelector("[data-dashboard-banner-title]");
  const subtitle = root.querySelector("[data-dashboard-banner-subtitle]");
  const message = root.querySelector("[data-dashboard-banner-message]");
  const save = root.querySelector("[data-dashboard-banner-save]");
  const remove = root.querySelector("[data-dashboard-banner-remove]");
  const selected = root.querySelector("[data-dashboard-banner-selected]");
  const bannerDraft = (root.__customHouseBannerDraft ||= {});
  const updatePreviewText = () => {
    const current = collectionBannerData(getDashboardData?.() || {});
    renderCollectionBannerPreview(root, {
      ...current,
      ...(bannerDraft.bannerImageUrl ? { bannerImageUrl: bannerDraft.bannerImageUrl } : {}),
      bannerTitle: title?.value || "",
      bannerSubtitle: subtitle?.value || "",
    });
  };
  title?.addEventListener("input", updatePreviewText);
  subtitle?.addEventListener("input", updatePreviewText);
  input?.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;
    if (bannerDraft.bannerImageUrl?.startsWith("blob:")) URL.revokeObjectURL(bannerDraft.bannerImageUrl);
    bannerDraft.bannerImageUrl = URL.createObjectURL(file);
    renderCollectionBannerPreview(root, {
      bannerImageUrl: bannerDraft.bannerImageUrl,
      bannerTitle: title?.value || "",
      bannerSubtitle: subtitle?.value || "",
    });
    if (selected) {
      selected.textContent = dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_selected_value_da2e2d", { dynamic: file.name });
      selected.hidden = false;
    }
    setBannerMessage(message, dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_image_selected_save_changes_to_publish_it_0b28f7"), "neutral");
  });
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form.dataset.saving === "true") return;
    form.dataset.saving = "true";
    const restoreButton = setActionLoading(save, "Saving...");
    setBannerMessage(message, dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_saving_collection_banner_fbd278"), "neutral");
    try {
      const collection = await saveCollectionBanner(form);
      if (bannerDraft.bannerImageUrl?.startsWith("blob:")) URL.revokeObjectURL(bannerDraft.bannerImageUrl);
      bannerDraft.bannerImageUrl = "";
      if (input) input.value = "";
      if (selected) {
        selected.textContent = "";
        selected.hidden = true;
      }
      hydrateCollectionBannerManager(root, { collection });
      if (typeof refreshDashboard === "function") {
        await refreshDashboard({ quiet: true });
      }
      setBannerMessage(message, dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_collection_banner_updated_8639bc"), "success");
      showDashboardToast(root, dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_collection_banner_updated_8639bc"), "success");
    } catch (error) {
      const text = error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_collection_banner_could_not_be_saved_5e7027");
      setBannerMessage(message, text, "error");
      showDashboardToast(root, text, "error");
    } finally {
      form.dataset.saving = "false";
      restoreButton();
      if (message) {
        window.setTimeout(() => {
          message.dataset.persist = "false";
        }, 2200);
      }
    }
  });
  remove?.addEventListener("click", () => {
    openDashboardActionModal(
      root,
      {
        kind: "collection-banner-remove",
        eyebrow: dashboardTranslate("creator_dashboard_extended.account_collection_banner_63d2f2"),
        title: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_remove_collection_banner_f9b01d"),
        description: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_this_clears_the_banner_image_title_and_description_e2769b"),
        confirm: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_remove_banner_9a14c5"),
        loading: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_removing_00603e"),
        destructive: true,
        toast: dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_collection_banner_removed_b932d8"),
        onConfirm: async () => {
          const collection = await removeCollectionBanner();
          if (bannerDraft.bannerImageUrl?.startsWith("blob:")) URL.revokeObjectURL(bannerDraft.bannerImageUrl);
          bannerDraft.bannerImageUrl = "";
          if (input) input.value = "";
          hydrateCollectionBannerManager(root, { collection });
          if (typeof refreshDashboard === "function") {
            await refreshDashboard({ quiet: true });
          }
        },
      },
      remove,
    );
  });
}

function setCopyFeedback(button, text, tone = "success") {
  const labelNode = Array.from(button.children || []).find(
    (child) => !child.classList?.contains("material-symbols-outlined"),
  );
  const currentLabel = labelNode?.textContent || button.textContent || dashboardTranslate("creator_dashboard_extended.dashboard_overview_copy_link_34bb1c");
  const originalLabel = button.dataset.copyOriginalLabel || currentLabel;
  button.dataset.copyOriginalLabel = originalLabel;
  const explicitTarget = button.dataset.dashboardCopyMessageTarget
    ? document.querySelector(button.dataset.dashboardCopyMessageTarget)
    : null;
  const localTarget =
    explicitTarget ||
    button.parentElement?.querySelector("[data-dashboard-copy-store-message], [data-dashboard-copy-referral-message]");
  if (localTarget) {
    localTarget.textContent = text;
    localTarget.dataset.copyTone = tone;
  }
  const nextLabel = tone === "success" ? dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_copied_379490") : dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_copy_65eaa2");
  if (labelNode) {
    labelNode.textContent = nextLabel;
  } else {
    button.textContent = nextLabel;
  }
  window.setTimeout(() => {
    if (localTarget && localTarget.textContent === text) {
      localTarget.textContent = "";
      delete localTarget.dataset.copyTone;
    }
    const activeLabelNode = Array.from(button.children || []).find(
      (child) => !child.classList?.contains("material-symbols-outlined"),
    );
    const activeLabel = activeLabelNode?.textContent || button.textContent;
    if (activeLabel === dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_copied_379490") || activeLabel === dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_copy_65eaa2")) {
      if (activeLabelNode) {
        activeLabelNode.textContent = button.dataset.copyOriginalLabel || dashboardTranslate("creator_dashboard_extended.dashboard_overview_copy_link_34bb1c");
      } else {
        button.textContent = button.dataset.copyOriginalLabel || dashboardTranslate("creator_dashboard_extended.dashboard_overview_copy_link_34bb1c");
      }
    }
  }, 2600);
}

function bindReferralCopy(root, url, message) {
  root.querySelectorAll("[data-dashboard-copy-referral]").forEach((button) => {
    button.disabled = !url;
    button.onclick = async () => {
      if (!url) return;
      try {
        await navigator.clipboard.writeText(url);
        if (message) message.textContent = dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_referral_link_copied_44c8ba");
        setCopyFeedback(button, dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_referral_link_copied_44c8ba"));
      } catch {
        if (message) message.textContent = dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_copy_the_referral_link_manually_fc8de2");
        setCopyFeedback(button, dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_copy_the_referral_link_manually_fc8de2"), "error");
      }
    };
  });
}

function bindStoreCopy(root, url, message) {
  root.querySelectorAll("[data-dashboard-copy-store]").forEach((button) => {
    button.disabled = !url;
    button.onclick = async () => {
      if (!url) return;
      try {
        await copyStoreUrl(button, url);
        if (message) message.textContent = "";
      } catch {
        if (message) message.textContent = "";
        setCopyFeedback(button, dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_copy_failed_f2c489"), "error");
      }
    };
  });
}

function storeShareTargets(url, title) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title || dashboardTranslate("creator_dashboard.share_creator_collection"));
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    x: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  };
}

async function copyStoreUrl(button, url) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(url);
  } else {
    const textarea = document.createElement("textarea");
    textarea.value = url;
    textarea.setAttribute("readonly", "readonly");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    if (!copied) throw new Error(dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_copy_failed_14b3c6"));
  }
  setCopyFeedback(button, "");
}

function bindStoreShare(root, url, title) {
  const targets = url ? storeShareTargets(url, title) : null;
  const menu = root.querySelector("[data-dashboard-share-menu]");
  const button = root.querySelector("[data-dashboard-share-store]");
  const instagramCopy = root.querySelector("[data-dashboard-share-instagram-copy]");
  const links = {
    facebook: root.querySelector("[data-dashboard-share-facebook]"),
    x: root.querySelector("[data-dashboard-share-x]"),
    whatsapp: root.querySelector("[data-dashboard-share-whatsapp]"),
    linkedin: root.querySelector("[data-dashboard-share-linkedin]"),
  };

  Object.entries(links).forEach(([key, link]) => {
    if (!link) return;
    if (targets?.[key]) {
      link.href = targets[key];
      link.hidden = false;
    } else {
      link.removeAttribute("href");
      link.hidden = true;
    }
  });
  if (instagramCopy) instagramCopy.disabled = !url;
  if (button) {
    button.disabled = !url;
    button.onclick = async () => {
      if (!url) return;
      if (navigator.share) {
        try {
          await navigator.share({ title, text: title, url });
          return;
        } catch (error) {
          if (error?.name === "AbortError") return;
        }
      }
      if (!menu) {
        try {
          await copyStoreUrl(button, url);
        } catch {
          setCopyFeedback(button, dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_copy_failed_f2c489"), "error");
        }
        return;
      }
      menu.hidden = !menu.hidden;
      button.setAttribute("aria-expanded", menu.hidden ? "false" : "true");
    };
  }
  if (instagramCopy) {
    instagramCopy.onclick = async () => {
      if (!url) return;
      try {
        await copyStoreUrl(instagramCopy, url);
      } catch {
        setCopyFeedback(instagramCopy, dashboardTranslate("creator_dashboard_extended.notifications_banner_and_sharing_copy_failed_f2c489"), "error");
      }
    };
  }
}

function activateDashboardTab(root, tabName = "overview") {
  const nextTab = tabName || "overview";
  root.querySelectorAll("[data-dashboard-tab-target]").forEach((trigger) => {
    const active = trigger.dataset.dashboardTabTarget === nextTab;
    trigger.classList.toggle("is-active", active);
    trigger.setAttribute("aria-selected", active ? "true" : "false");
  });
  root.querySelectorAll("[data-dashboard-tab-panel]").forEach((panel) => {
    const active = panel.dataset.dashboardTabPanel === nextTab;
    panel.classList.toggle("is-active", active);
    panel.hidden = !active;
  });
}

function dashboardIsMobile() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 1100px)").matches
  );
}

function resetDashboardHorizontalScroll() {
  if (!dashboardIsMobile() || !window.scrollX) return;
  document.documentElement.scrollLeft = 0;
  document.body.scrollLeft = 0;
}

function setDashboardMobileNav(root, open) {
  const isOpen = Boolean(open);
  root.classList.toggle("customhouse-dashboard-nav-open", isOpen);
  root.querySelector(".customhouse-dashboard-sidebar")?.setAttribute(
    "aria-hidden",
    String(dashboardIsMobile() ? !isOpen : root.classList.contains("customhouse-dashboard-sidebar-collapsed")),
  );
}

function setDashboardSidebarCollapsed(root, collapsed) {
  const isCollapsed = Boolean(collapsed);
  root.classList.toggle("customhouse-dashboard-sidebar-collapsed", isCollapsed);
  root.querySelector(".customhouse-dashboard-menu")?.setAttribute(
    "aria-expanded",
    String(dashboardIsMobile() ? root.classList.contains("customhouse-dashboard-nav-open") : !isCollapsed),
  );
  root.querySelector(".customhouse-dashboard-sidebar")?.setAttribute(
    "aria-hidden",
    String(dashboardIsMobile() ? !root.classList.contains("customhouse-dashboard-nav-open") : isCollapsed),
  );
}

function bindDashboardMobileNav(root) {
  if (root.__customHouseMobileNavBound) return;
  root.__customHouseMobileNavBound = true;
  const menuButton = root.querySelector(".customhouse-dashboard-menu");
  const sidebar = root.querySelector(".customhouse-dashboard-sidebar");
  if (!menuButton || !sidebar) return;
  menuButton.setAttribute("aria-expanded", dashboardIsMobile() ? "false" : "true");
  menuButton.setAttribute("aria-controls", "customhouse-dashboard-sidebar");
  sidebar.id ||= "customhouse-dashboard-sidebar";

  menuButton.addEventListener("click", () => {
    if (dashboardIsMobile()) {
      setDashboardMobileNav(
        root,
        !root.classList.contains("customhouse-dashboard-nav-open"),
      );
      menuButton.setAttribute(
        "aria-expanded",
        String(root.classList.contains("customhouse-dashboard-nav-open")),
      );
      return;
    }
    setDashboardSidebarCollapsed(
      root,
      !root.classList.contains("customhouse-dashboard-sidebar-collapsed"),
    );
  });
  root.addEventListener("click", (event) => {
    if (
      root.classList.contains("customhouse-dashboard-nav-open") &&
      !event.target.closest(".customhouse-dashboard-sidebar") &&
      !event.target.closest(".customhouse-dashboard-menu")
    ) {
      setDashboardMobileNav(root, false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setDashboardMobileNav(root, false);
  });
  const mobileQuery = window.matchMedia("(max-width: 1100px)");
  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", () => {
      setDashboardMobileNav(root, false);
      setDashboardSidebarCollapsed(root, false);
    });
  } else if (typeof mobileQuery.addListener === "function") {
    mobileQuery.addListener(() => {
      setDashboardMobileNav(root, false);
      setDashboardSidebarCollapsed(root, false);
    });
  }
  setDashboardMobileNav(root, false);
  setDashboardSidebarCollapsed(root, false);
  resetDashboardHorizontalScroll();
  window.addEventListener("resize", resetDashboardHorizontalScroll);
}

export function bindDashboardTabs(root) {
  root.querySelectorAll("[data-dashboard-tab-target]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const tabName = trigger.dataset.dashboardTabTarget;
      if (!tabName) return;
      event.preventDefault();
      activateDashboardTab(root, tabName);
      setDashboardMobileNav(root, false);
      root.querySelector(".customhouse-dashboard-main")?.scrollIntoView({
        block: "start",
        behavior: "smooth",
      });
    });
  });
  activateDashboardTab(root, "overview");
}

function fallbackEarningsSeries(totalLabel) {
  const today = new Date();
  return [4, 3, 2, 1, 0].map((offset) => {
    const date = new Date(today);
    date.setDate(today.getDate() - offset * 7);
    const label = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
    }).format(date);
    const isLatest = offset === 0;
    const value = isLatest
      ? Number(String(totalLabel || "0").replace(/[^0-9.,-]/g, "").replace(",", ".")) || 0
      : 0;
    return {
      label,
      value,
      valueLabel: isLatest ? String(totalLabel || "0.00") : "0.00",
    };
  });
}

function renderEarningsCharts(root, overview = {}) {
  const source =
    Array.isArray(overview.earningsSeries) && overview.earningsSeries.length
      ? overview.earningsSeries
      : fallbackEarningsSeries(overview.totalEarnings);
  const rawMaxValue = Math.max(
    ...source.map((item) => Number(item.value) || 0),
    1,
  );
  const tickStep = Math.max(1, Math.ceil(rawMaxValue / 4 / 10) * 10);
  const maxValue = Math.max(tickStep * 4, rawMaxValue);
  root.querySelectorAll("[data-dashboard-earnings-chart]").forEach((chart) => {
    chart.replaceChildren();
    const svgNamespace = "http://www.w3.org/2000/svg";
    const compact = typeof window !== "undefined" && window.matchMedia("(max-width: 520px)").matches;
    const width = compact ? Math.max(360, source.length * 70) : Math.max(720, source.length * 104);
    const height = compact ? 230 : 250;
    const padding = compact
      ? { top: 32, right: 34, bottom: 42, left: 42 }
      : { top: 32, right: 42, bottom: 46, left: 48 };
    const plotWidth = width - padding.left - padding.right;
    const plotHeight = height - padding.top - padding.bottom;
    const baseline = padding.top + plotHeight;
    const points = source.map((item, index) => {
      const x =
        source.length === 1
          ? padding.left + plotWidth / 2
          : padding.left + (plotWidth / (source.length - 1)) * index;
      const value = Math.max(Number(item.value) || 0, 0);
      const y = baseline - (value / maxValue) * plotHeight;
      return { ...item, x, y, value };
    });
    const pointPath = points.map((point) => `${point.x},${point.y}`).join(" ");
    const areaPath = `${padding.left},${baseline} ${pointPath} ${
      padding.left + plotWidth
    },${baseline}`;

    const svg = document.createElementNS(svgNamespace, "svg");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", dashboardTranslate("creator_dashboard_extended.overview_and_referrals_commission_earnings_line_chart_9d85a1"));

    const defs = document.createElementNS(svgNamespace, "defs");
    const gradient = document.createElementNS(svgNamespace, "linearGradient");
    gradient.id = `customhouse-earnings-fill-${Math.random()
      .toString(36)
      .slice(2)}`;
    gradient.setAttribute("x1", "0");
    gradient.setAttribute("x2", "0");
    gradient.setAttribute("y1", "0");
    gradient.setAttribute("y2", "1");
    const stopTop = document.createElementNS(svgNamespace, "stop");
    stopTop.setAttribute("offset", "0%");
    stopTop.setAttribute("stop-color", "#6d28f5");
    stopTop.setAttribute("stop-opacity", ".18");
    const stopBottom = document.createElementNS(svgNamespace, "stop");
    stopBottom.setAttribute("offset", "100%");
    stopBottom.setAttribute("stop-color", "#6d28f5");
    stopBottom.setAttribute("stop-opacity", "0");
    gradient.append(stopTop, stopBottom);
    defs.append(gradient);
    svg.append(defs);

    [0, 1, 2, 3, 4].forEach((tick) => {
      const y = padding.top + (plotHeight / 4) * tick;
      const valueLabel = String(maxValue - tickStep * tick);
      const axis = document.createElementNS(svgNamespace, "text");
      axis.setAttribute("x", String(padding.left - 14));
      axis.setAttribute("y", String(y + 4));
      axis.setAttribute("class", "customhouse-earnings-axis");
      axis.textContent = valueLabel;
      svg.append(axis);

      const grid = document.createElementNS(svgNamespace, "line");
      grid.setAttribute("x1", String(padding.left));
      grid.setAttribute("x2", String(padding.left + plotWidth));
      grid.setAttribute("y1", String(y));
      grid.setAttribute("y2", String(y));
      grid.setAttribute("class", "customhouse-earnings-gridline");
      svg.append(grid);
    });

    const area = document.createElementNS(svgNamespace, "polygon");
    area.setAttribute("points", areaPath);
    area.setAttribute("fill", `url(#${gradient.id})`);
    svg.append(area);

    const line = document.createElementNS(svgNamespace, "polyline");
    line.setAttribute("points", pointPath);
    line.setAttribute("class", "customhouse-earnings-line");
    svg.append(line);

    points.forEach((point, index) => {
      if (index > 0 && index < points.length - 1) {
        const guide = document.createElementNS(svgNamespace, "line");
        guide.setAttribute("x1", String(point.x));
        guide.setAttribute("x2", String(point.x));
        guide.setAttribute("y1", String(padding.top));
        guide.setAttribute("y2", String(baseline));
        guide.setAttribute("class", "customhouse-earnings-guide");
        svg.append(guide);
      }

      const dot = document.createElementNS(svgNamespace, "circle");
      dot.setAttribute("cx", String(point.x));
      dot.setAttribute("cy", String(point.y));
      dot.setAttribute("r", "5");
      dot.setAttribute("class", "customhouse-earnings-dot");
      svg.append(dot);

      const isLatestValue = index === points.length - 1 && point.value > 0;
      if (isLatestValue) {
        const value = document.createElementNS(svgNamespace, "text");
        value.setAttribute("x", String(point.x));
        value.setAttribute("y", String(Math.max(18, point.y - 14)));
        value.setAttribute("class", "customhouse-earnings-value");
        value.textContent = point.valueLabel || "0.00";
        svg.append(value);
      }

      const label = document.createElementNS(svgNamespace, "text");
      label.setAttribute("x", String(point.x));
      label.setAttribute("y", String(height - 14));
      label.setAttribute("class", "customhouse-earnings-label");
      label.textContent = point.label || "";
      svg.append(label);
    });

    chart.append(svg);
  });
}

function renderTopProducts(list, empty, products) {
  if (!list || !empty) return;
  list.replaceChildren();
  empty.hidden = products.length > 0;
  products.forEach((product) => {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    const meta = document.createElement("span");
    title.textContent = product.title || dashboardTranslate("creator_dashboard_extended.design_review_product_ede978");
    meta.textContent = dashboardTranslate("creator_dashboard_extended.overview_and_referrals_value_sold_08c570", { dynamic: product.unitsSold ?? 0 });
    item.append(title, meta);
    list.append(item);
  });
}

function submissionTimestamp(product) {
  const status = String(product.status || "").toUpperCase();
  return (
    (status === "PUBLISHED" && product.publishedAt) ||
    (status === "REJECTED" && product.rejectedAt) ||
    (status === "ARCHIVED" && product.updatedAt) ||
    product.submittedAt ||
    product.updatedAt ||
    product.createdAt ||
    ""
  );
}

// eslint-disable-next-line no-unused-vars
function submissionDateLabel(product) {
  const status = String(product.status || "").toUpperCase();
  const prefix =
    status === "PUBLISHED" ? dashboardTranslate("creator_dashboard.status_published") :
    status === "REJECTED" ? dashboardTranslate("creator_dashboard.status_rejected") :
    status === "ARCHIVED" ? dashboardTranslate("creator_dashboard.status_archived") :
    dashboardTranslate("creator_dashboard.status_submitted");
  return `${prefix} ${formatDate(submissionTimestamp(product))}`;
}

function recentSubmissionProducts(products, limit = 5) {
  const allowed = new Set(["PENDING", "REJECTED", "PUBLISHED", "ARCHIVED"]);
  return (Array.isArray(products) ? products : [])
    .filter((product) => allowed.has(String(product.status || "").toUpperCase()))
    .sort((a, b) => {
      const aTime = new Date(submissionTimestamp(a) || 0).getTime();
      const bTime = new Date(submissionTimestamp(b) || 0).getTime();
      return bTime - aTime;
    })
    .slice(0, limit);
}

function renderRecentSubmissionsFromProducts(root, products) {
  const list = root?.querySelector("[data-dashboard-submissions]");
  renderSubmissions(list, recentSubmissionProducts(products));
}

function renderSubmissions(list, submissions) {
  if (!list) return;
  list.replaceChildren();
  if (!submissions.length) {
    const item = document.createElement("li");
    item.className = "customhouse-submission-empty";
    const title = document.createElement("strong");
    const copy = document.createElement("span");
    title.textContent = dashboardTranslate("creator_dashboard_extended.overview_and_referrals_no_submissions_yet_f551f8");
    copy.textContent = dashboardTranslate("creator_dashboard_extended.overview_and_referrals_designs_you_submit_for_review_will_appear_here_a6d2ae");
    item.append(title, copy);
    list.append(item);
    return;
  }

  submissions.forEach((submission) => {
    const item = document.createElement("li");
    item.className = "customhouse-submission-row";
    item.setAttribute("role", "row");

    const product = document.createElement("span");
    product.className = "customhouse-submission-product";
    if (submission.previewUrl?.startsWith("https://")) {
      const image = document.createElement("img");
      image.src = submission.previewUrl;
      image.alt = "";
      image.loading = "lazy";
      product.append(image);
    } else {
      const thumb = document.createElement("i");
      thumb.setAttribute("aria-hidden", "true");
      product.append(thumb);
    }
    const copy = document.createElement("span");
    const title = document.createElement("strong");
    const type = document.createElement("small");
    title.textContent = submission.title || submission.baseProductTitle || dashboardTranslate("creator_dashboard_extended.overview_and_referrals_untitled_design_a42f77");
    type.textContent = submission.baseProductTitle || dashboardTranslate("creator_dashboard_extended.overview_and_referrals_design_5e8695");
    copy.append(title, type);
    product.append(copy);

    const status = document.createElement("span");
    status.className = `customhouse-status-badge customhouse-status-badge--${String(
      submission.status || "draft",
    ).toLowerCase()}`;
    status.textContent = creatorProductStatusLabel(submission.status);

    const action = document.createElement("span");
    action.className = "customhouse-submission-action";
    const statusValue = String(submission.status || "").toUpperCase();
    if (statusValue === "REJECTED") {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.creatorProductDesign = submission.id;
      button.textContent = dashboardTranslate("creator_dashboard_extended.overview_and_referrals_edit_design_e3a8af");
      action.append(button);
    } else if (statusValue === "PUBLISHED") {
      const link = document.createElement("a");
      link.href =
        submission.publicProductUrl || `/apps/customhouse/design/${encodeURIComponent(submission.id)}`;
      link.textContent = dashboardTranslate("creator_dashboard_extended.overview_and_referrals_view_product_212185");
      action.append(link);
    } else {
      action.textContent = statusValue === "ARCHIVED"
        ? dashboardTranslate("creator_dashboard.status_archived")
        : dashboardTranslate("creator_dashboard_extended.overview_and_referrals_view_status_cf2998");
    }

    item.append(product, status, action);
    list.append(item);
  });
}

function afterFirstPaint(callback) {
  if (typeof requestAnimationFrame !== "function") {
    setTimeout(callback, 0);
    return;
  }
  requestAnimationFrame(() => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(callback, { timeout: 2500 });
      return;
    }
    setTimeout(callback, 400);
  });
}

function referralTotalLabel(totals, field, fallback = "0.00 kr") {
  if (!Array.isArray(totals) || !totals.length) return fallback;
  return totals
    .map((total) => total?.[field])
    .filter(Boolean)
    .join(" + ") || fallback;
}

function setReferralText(profile, selector, value) {
  profile.querySelectorAll(selector).forEach((node) => {
    node.textContent = String(value ?? "0");
  });
}

function renderReferralCreators(profile, referrals = {}) {
  const list = profile.querySelector("[data-dashboard-referral-creators]");
  const empty = profile.querySelector("[data-dashboard-referral-creators-empty]");
  if (!list) return;
  const creators = Array.isArray(referrals.referredCreators) ? referrals.referredCreators : [];
  list.innerHTML = "";
  if (empty) empty.hidden = creators.length > 0;
  creators.slice(0, 25).forEach((creator) => {
    const item = document.createElement("li");
    item.className = "customhouse-referral-list-item";
    const title = document.createElement("strong");
    title.textContent = creator.displayName || dashboardTranslate("creator_dashboard_extended.overview_and_referrals_unnamed_creator_ac3e70");
    const meta = document.createElement("span");
    meta.textContent = `${titleCaseStatus(creator.status)} • ${creator.saleCount || 0} sale${creator.saleCount === 1 ? "" : "s"}`;
    const value = document.createElement("b");
    value.textContent = referralTotalLabel(creator.totals, "final");
    item.append(title, meta, value);
    list.append(item);
  });
}

function renderReferralEarnings(profile, referrals = {}) {
  const list = profile.querySelector("[data-dashboard-referral-earnings]");
  const empty = profile.querySelector("[data-dashboard-referral-earnings-empty]");
  if (!list) return;
  const rows = Array.isArray(referrals.rows) ? referrals.rows : [];
  list.innerHTML = "";
  if (empty) empty.hidden = rows.length > 0;
  rows.slice(0, 25).forEach((row) => {
    const item = document.createElement("li");
    item.className = "customhouse-referral-list-item";
    const title = document.createElement("strong");
    title.textContent = row.referredCreator?.displayName || dashboardTranslate("creator_dashboard_extended.overview_and_referrals_referred_creator_3e56b0");
    const meta = document.createElement("span");
    meta.textContent = `${formatDate(row.createdAt)} • ${row.ratePercent || "2%"} of eligible creator earnings`;
    const value = document.createElement("b");
    value.textContent = row.finalEntitlement || "0.00";
    item.append(title, meta, value);
    if (Array.isArray(row.adjustments) && row.adjustments.length) {
      const adjustment = document.createElement("small");
      adjustment.textContent = dashboardTranslate("creator_dashboard_extended.overview_and_referrals_refund_adjustments_value_3b384c", { dynamic: row.adjustmentsTotal });
      item.append(adjustment);
    }
    list.append(item);
  });
}

function renderReferralFinancials(profile, referrals = {}) {
  const summary = referrals.summary || {};
  const totals = Array.isArray(summary.totals) ? summary.totals : [];
  const counts = summary.referralStatusCounts || {};
  setReferralText(profile, "[data-dashboard-referral-total-creators]", summary.totalReferrals || 0);
  setReferralText(profile, "[data-dashboard-referral-original]", referralTotalLabel(totals, "original"));
  setReferralText(profile, "[data-dashboard-referral-adjustments]", referralTotalLabel(totals, "adjustments"));
  setReferralText(profile, "[data-dashboard-referral-final]", referralTotalLabel(totals, "final"));
  setReferralText(profile, "[data-dashboard-referral-pending]", counts.PENDING || 0);
  setReferralText(profile, "[data-dashboard-referral-approved]", counts.APPROVED || 0);
  setReferralText(profile, "[data-dashboard-referral-rejected]", counts.REJECTED || 0);
  setReferralText(profile, "[data-dashboard-referral-suspended]", counts.SUSPENDED || 0);
  renderReferralCreators(profile, referrals);
  renderReferralEarnings(profile, referrals);
}

function selectedPayoutBalance(payouts = {}) {
  const currencies = Array.isArray(payouts.balance?.currencies)
    ? payouts.balance.currencies
    : [];
  return currencies[0] || null;
}

function payoutMethodTypeLabel(type) {
  return type === "BANK_TRANSFER" ? dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_bank_transfer_a5579a") : "PayPal";
}

function payoutMethodOptionLabel(method) {
  return `${payoutMethodTypeLabel(method.type)} • ${method.displayLabel || dashboardTranslate("creator_dashboard_extended.payout_method_editor_saved_destination_de3c8b")}`;
}

function payoutMethodStatusMessage(method) {
  const type = payoutMethodTypeLabel(method.type);
  if (method.status === "VERIFIED") return dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_value_is_active_5ebdd7", { dynamic: type });
  if (method.status === "DISABLED") return dashboardTranslate("creator_dashboard.status_disabled");
  return dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_value_is_not_active_yet_19f0c7", { dynamic: type });
}

function payoutMethodIconLabel(type) {
  return type === "BANK_TRANSFER" ? "account_balance" : "payments";
}

function payoutMethodShortLabel(method) {
  return method.displayLabel || dashboardTranslate("creator_dashboard_extended.payout_method_editor_saved_destination_de3c8b");
}

function payoutMethodEditDetails(method) {
  return method?.editDetails && typeof method.editDetails === "object"
    ? method.editDetails
    : {};
}

function setPayoutInputValue(form, name, value) {
  const input = form?.querySelector(`[name="${name}"]`);
  if (!input) return;
  input.value = value || "";
}

function appendPayoutCell(row, label, value, className = "") {
  const cell = document.createElement("td");
  cell.dataset.label = label;
  if (className) cell.className = className;
  if (value instanceof Node) {
    cell.append(value);
  } else {
    cell.textContent = String(value || "");
  }
  row.append(cell);
  return cell;
}

function showDashboardToast(root, message, tone = "success") {
  const target = root.querySelector("[data-dashboard-message]");
  if (!target) return;
  window.clearTimeout(root.__customHouseDashboardToastTimer);
  target.hidden = false;
  target.textContent = message;
  target.dataset.toast = "true";
  target.dataset.tone = tone;
  target.classList.toggle("customhouse-error", tone === "error");
  target.classList.toggle("customhouse-success", tone === "success");
  root.__customHouseDashboardToastTimer = window.setTimeout(() => {
    if (target.dataset.toast === "true" && target.textContent === message) {
      target.hidden = true;
      target.textContent = "";
      target.dataset.toast = "";
      target.dataset.tone = "";
      target.classList.remove("customhouse-error", "customhouse-success");
    }
  }, 4200);
}

function resetPayoutMethodForm(root) {
  const form = root.querySelector("[data-dashboard-payout-method-form]");
  const methodId = root.querySelector("[data-payout-method-id]");
  const methodType = root.querySelector("[data-payout-method-type]");
  const title = root.querySelector("[data-dashboard-payout-method-form-title]");
  const submit = root.querySelector("[data-dashboard-payout-method-submit]");
  const cancel = root.querySelector("[data-dashboard-payout-method-cancel]");
  if (form) form.reset();
  if (methodId) methodId.value = "";
  if (methodType) {
    methodType.value = "PAYPAL";
    methodType.disabled = false;
    methodType.dispatchEvent(new Event("change"));
  }
  if (title) title.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_add_payout_method_ed56fc");
  if (submit) submit.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_save_method_90b7a2");
  if (cancel) cancel.hidden = true;
}

function payoutMethodModal(root) {
  return dashboardModalQuery(root, "[data-dashboard-payout-method-modal]");
}

function closePayoutMethodModal(root) {
  const modal = payoutMethodModal(root);
  const form = dashboardModalQuery(root, "[data-dashboard-payout-method-modal-form]");
  const message = dashboardModalQuery(root, "[data-dashboard-payout-method-modal-message]");
  if (form) form.reset();
  if (message) {
    message.hidden = true;
    message.textContent = "";
    message.classList.remove("customhouse-error", "customhouse-success");
  }
  if (modal) modal.hidden = true;
  document.body.classList.remove("customhouse-modal-open");
}

function editPayoutMethod(root, method) {
  const modal = payoutMethodModal(root);
  const form = dashboardModalQuery(root, "[data-dashboard-payout-method-modal-form]");
  const methodId = dashboardModalQuery(root, "[data-payout-method-modal-id]");
  const methodType = dashboardModalQuery(root, "[data-payout-method-modal-type]");
  const title = dashboardModalQuery(root, "[data-dashboard-payout-method-modal-title]");
  const summary = dashboardModalQuery(root, "[data-dashboard-payout-method-modal-summary]");
  const current = dashboardModalQuery(root, "[data-payout-method-modal-current]");
  const currentIcon = dashboardModalQuery(root, "[data-payout-method-modal-current-icon]");
  const paypalField = dashboardModalQuery(root, "[data-payout-modal-paypal-field]");
  const bankFields = dashboardModalQuery(root, "[data-payout-modal-bank-fields]");
  const isDefault = form?.querySelector('input[name="isDefault"]');
  const isBank = method.type === "BANK_TRANSFER";
  const displayLabel = payoutMethodShortLabel(method);
  const editDetails = payoutMethodEditDetails(method);
  form?.reset();
  if (methodId) methodId.value = method.id || "";
  if (methodType) methodType.value = method.type || "PAYPAL";
  if (isDefault) isDefault.checked = Boolean(method.isDefault);
  if (title) title.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_edit_value_method_afda67", { dynamic: payoutMethodTypeLabel(method.type) });
  if (summary) summary.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_review_the_saved_details_below_and_update_only_98c76a");
  if (current) current.textContent = displayLabel;
  if (currentIcon) currentIcon.textContent = payoutMethodIconLabel(method.type);
  if (paypalField) paypalField.hidden = isBank;
  if (bankFields) bankFields.hidden = !isBank;
  const paypalEmail = form?.querySelector('input[name="paypalEmail"]');
  const iban = form?.querySelector('input[name="iban"]');
  setPayoutInputValue(form, "accountHolderName", editDetails.accountHolderName);
  if (paypalEmail && !isBank) paypalEmail.placeholder = editDetails.paypalEmail ? dashboardTranslate("creator_dashboard_extended.payout_method_editor_you_example_com_22ad5d") : dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_enter_paypal_email_5aca03");
  if (iban && isBank) iban.placeholder = editDetails.iban ? "IBAN" : dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_enter_iban_or_use_local_account_details_9500a8");
  if (!isBank) {
    setPayoutInputValue(form, "paypalEmail", editDetails.paypalEmail);
  } else {
    setPayoutInputValue(form, "bankName", editDetails.bankName);
    setPayoutInputValue(form, "country", editDetails.country);
    setPayoutInputValue(form, "iban", editDetails.iban);
    setPayoutInputValue(form, "swiftBic", editDetails.swiftBic);
    setPayoutInputValue(form, "accountNumber", editDetails.accountNumber);
    setPayoutInputValue(form, "routingNumber", editDetails.routingNumber);
  }
  if (modal) {
    modal.hidden = false;
    document.body.classList.add("customhouse-modal-open");
    const firstInput = isBank
      ? bankFields?.querySelector("input")
      : paypalField?.querySelector("input");
    firstInput?.focus();
  }
}

function renderPayoutMethods(profile, payouts = {}) {
  const list = profile.querySelector("[data-dashboard-payout-methods]");
  const empty = profile.querySelector("[data-dashboard-payout-methods-empty]");
  const note = profile.querySelector("[data-dashboard-payout-method-note]");
  const requestNote = profile.querySelector("[data-dashboard-payout-request-note]");
  const select = profile.querySelector("[data-dashboard-payout-method-select]");
  const button = profile.querySelector("[data-dashboard-payout-request-button]");
  const addForm = profile.querySelector("[data-dashboard-payout-method-form]");
  const addFormTitle = profile.querySelector("[data-dashboard-payout-method-form-title]");
  const saveMessage = profile.querySelector("[data-dashboard-payout-method-save-message]");
  const methods = Array.isArray(payouts.methods) ? payouts.methods : [];
  profile.__customHousePayoutMethods = methods;
  const dashboardRoot = profile.closest("[data-customhouse-dashboard]");
  if (dashboardRoot) dashboardRoot.__customHousePayoutMethods = methods;
  const activeMethods = methods.filter((method) => method.status === "VERIFIED");
  const inactiveMethods = methods.filter((method) => method.status !== "VERIFIED");
  const savedTypes = new Set(methods.map((method) => method.type));
  const hasAllMethodTypes = savedTypes.has("PAYPAL") && savedTypes.has("BANK_TRANSFER");
  if (addForm) addForm.hidden = hasAllMethodTypes;
  if (addFormTitle) {
    addFormTitle.hidden = false;
    addFormTitle.textContent = hasAllMethodTypes
      ? dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_all_payout_methods_saved_707d53")
      : dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_add_payout_method_ed56fc");
  }
  if (saveMessage && hasAllMethodTypes) {
    saveMessage.hidden = false;
    saveMessage.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_use_the_3_dot_button_on_a_saved_831b96");
  } else if (saveMessage && saveMessage.textContent === dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_use_the_3_dot_button_on_a_saved_831b96")) {
    saveMessage.hidden = true;
    saveMessage.textContent = "";
  }
  if (list) {
    list.innerHTML = "";
    if (empty) empty.hidden = methods.length > 0;
    methods.forEach((method) => {
      const item = document.createElement("li");
      item.className = "customhouse-payout-method-item";
      item.dataset.payoutMethodId = method.id || "";
      const icon = document.createElement("span");
      icon.className = "material-symbols-outlined notranslate customhouse-payout-method-icon";
      icon.setAttribute("translate", "no");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = payoutMethodIconLabel(method.type);
      const copy = document.createElement("span");
      copy.className = "customhouse-payout-method-copy";
      const title = document.createElement("strong");
      title.textContent = payoutMethodTypeLabel(method.type);
      const meta = document.createElement("span");
      meta.textContent = payoutMethodShortLabel(method);
      copy.append(title, meta);
      const badges = document.createElement("span");
      badges.className = "customhouse-payout-method-badges";
      if (method.isDefault) {
        const defaultBadge = document.createElement("small");
        defaultBadge.className = "customhouse-payout-badge customhouse-payout-badge-neutral";
        defaultBadge.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_default_d5a0ed");
        badges.append(defaultBadge);
      }
      const value = document.createElement("b");
      value.className = `customhouse-payout-badge ${method.status === "VERIFIED" ? "customhouse-payout-badge-success" : "customhouse-payout-badge-neutral"}`;
      value.textContent = method.status === "VERIFIED" ? dashboardTranslate("creator_dashboard_extended.products_active_57dc09") : titleCaseStatus(method.status || "DISABLED");
      badges.append(value);
      item.append(icon, copy, badges);
      if (method.status === "DISABLED") {
        const statusMessage = document.createElement("small");
        statusMessage.className = "customhouse-payout-method-helper";
        statusMessage.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_disabled_methods_cannot_be_used_for_withdrawals_99ce07");
        item.append(statusMessage);
      }
      const actions = document.createElement("div");
      actions.className = "customhouse-payout-method-actions";
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "customhouse-payout-method-edit-button";
      edit.setAttribute("aria-label", dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_edit_value_payout_method_a8393a", { dynamic: payoutMethodTypeLabel(method.type) }));
      edit.innerHTML = '<span class="material-symbols-outlined notranslate" translate="no" aria-hidden="true">more_horiz</span>';
      edit.dataset.payoutMethodEdit = method.id || "";
      actions.append(edit);
      item.append(actions);
      list.append(item);
    });
  }
  if (note) {
    if (activeMethods.length) {
      note.hidden = false;
      note.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_active_payout_methods_can_be_selected_for_withdrawals_e52006");
    } else if (inactiveMethods.length) {
      note.hidden = false;
      note.textContent = inactiveMethods
        .map(payoutMethodStatusMessage)
        .join(" ");
    } else {
      note.hidden = false;
      note.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_add_a_payout_method_before_requesting_a_withdrawal_6e6c47");
    }
  }
  if (select) {
    select.innerHTML = "";
    if (!activeMethods.length) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = methods.length ? dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_no_active_payout_method_available_b09b4e") : dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_add_a_payout_method_first_770c60");
      select.append(option);
      select.disabled = true;
    } else {
      select.disabled = false;
      activeMethods
        .sort((left, right) => Number(Boolean(right.isDefault)) - Number(Boolean(left.isDefault)))
        .forEach((method) => {
        const option = document.createElement("option");
        option.value = method.id;
        option.textContent = payoutMethodOptionLabel(method);
        option.selected = Boolean(method.isDefault);
        select.append(option);
      });
    }
  }
  if (requestNote) {
    requestNote.hidden = activeMethods.length > 0;
    requestNote.textContent = methods.length
      ? dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_no_active_payout_method_is_available_edit_or_bb1f9c")
      : dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_add_a_payout_method_before_requesting_a_withdrawal_6e6c47");
  }
  if (button) {
    button.dataset.hasVerifiedPayoutMethod = activeMethods.length ? "true" : "false";
  }
}

function renderPayoutBalance(profile, payouts = {}) {
  const balance = selectedPayoutBalance(payouts);
  const values = {
    "[data-dashboard-payout-available]": balance?.available || "0.00 kr",
    "[data-dashboard-payout-reserved]": balance?.reserved || "0.00 kr",
    "[data-dashboard-payout-paid]": balance?.paid || "0.00 kr",
    "[data-dashboard-payout-total-earned]": balance?.totalEarned || "0.00 kr",
    "[data-dashboard-payout-product]": balance?.productEarnings || "0.00 kr",
    "[data-dashboard-payout-referral]": balance?.referralEarnings || "0.00 kr",
    "[data-dashboard-payout-currency]": balance?.currency || dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_balance_d1cb04"),
  };
  Object.entries(values).forEach(([selector, value]) => {
    profile.querySelectorAll(selector).forEach((node) => {
      node.textContent = String(value);
    });
  });
  const currencySelect = profile.querySelector("[data-dashboard-payout-currency-select]");
  if (currencySelect) {
    const currencies = Array.isArray(payouts.balance?.currencies)
      ? payouts.balance.currencies
      : [];
    const selectedCurrency = balance?.currency || currencies[0]?.currency || "";
    if (currencySelect.tagName === "SELECT") {
      currencySelect.innerHTML = "";
      currencies.forEach((item) => {
        const option = document.createElement("option");
        option.value = item.currency;
        option.textContent = `${item.currency} (${item.available})`;
        currencySelect.append(option);
      });
    } else {
      currencySelect.value = selectedCurrency;
    }
  }
  const requestCurrency = profile.querySelector("[data-dashboard-payout-request-currency]");
  if (requestCurrency) {
    requestCurrency.textContent = balance?.currency
      ? `${balance.currency} available: ${balance.available || "0.00 kr"}`
      : dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_available_balance_fa8d91");
  }
  const button = profile.querySelector("[data-dashboard-payout-request-button]");
  if (button) {
    button.disabled =
      !balance ||
      !balance.canWithdraw ||
      button.dataset.hasVerifiedPayoutMethod === "false";
  }
}

function renderPayoutHistory(profile, payouts = {}) {
  const tableBody = profile.querySelector("[data-dashboard-payout-history]");
  const empty = profile.querySelector("[data-dashboard-payout-history-empty]");
  if (!tableBody) return;
  const rows = Array.isArray(payouts.payouts) ? payouts.payouts : [];
  tableBody.innerHTML = "";
  if (empty) empty.hidden = rows.length > 0;
  rows.forEach((payout) => {
    const row = document.createElement("tr");
    row.className = "customhouse-payout-history-row";
    const status = document.createElement("span");
    const rawStatus = payout.status || "REQUESTED";
    status.className = `customhouse-payout-badge customhouse-payout-history-status customhouse-payout-status-${String(rawStatus).toLowerCase()}`;
    status.textContent = titleCaseStatus(rawStatus);
    const method = document.createElement("span");
    method.className = "customhouse-payout-history-method";
    const methodIcon = document.createElement("span");
    methodIcon.className = "material-symbols-outlined notranslate customhouse-payout-history-method-icon";
    methodIcon.setAttribute("translate", "no");
    methodIcon.setAttribute("aria-hidden", "true");
    methodIcon.textContent = String(payout.method || "").toLowerCase().includes("bank") ? "account_balance" : "payments";
    const methodText = document.createElement("span");
    methodText.textContent = payout.method || dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_payout_method_978587");
    method.append(methodIcon, methodText);
    appendPayoutCell(row, dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_amount_c00227"), payout.amount || payout.requestedAmount || "0.00 kr", "customhouse-payout-history-amount");
    appendPayoutCell(row, dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_type_da14ae"), status);
    appendPayoutCell(row, dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_reference_b22a29"), payout.transactionReference ? dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_reference_value_30ec83", { dynamic: payout.transactionReference }) : "-");
    appendPayoutCell(row, dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_method_a9945b"), method);
    appendPayoutCell(row, dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_date_d517a0"), formatDate(payout.requestedAt));
    if (payout.rejectionReason) {
      row.title = `Rejected: ${payout.rejectionReason}`;
    }
    tableBody.append(row);
  });
}

function renderPayouts(profile, payouts = {}) {
  renderPayoutMethods(profile, payouts);
  renderPayoutBalance(profile, payouts);
  renderPayoutHistory(profile, payouts);
}

function bindPayoutForms(root, refreshDashboard) {
  if (root.dataset.payoutFormsBound === "true") return;
  root.dataset.payoutFormsBound = "true";
  const methodForm = root.querySelector("[data-dashboard-payout-method-form]");
  const methodModalForm = dashboardModalQuery(root, "[data-dashboard-payout-method-modal-form]");
  const savedMethods = root.querySelector("[data-dashboard-payout-methods]");
  const methodType = root.querySelector("[data-payout-method-type]");
  const paypalField = root.querySelector("[data-payout-paypal-field]");
  const bankFields = root.querySelector("[data-payout-bank-fields]");
  const syncMethodFields = () => {
    const bank = methodType?.value === "BANK_TRANSFER";
    if (paypalField) paypalField.hidden = bank;
    if (bankFields) bankFields.hidden = !bank;
  };
  methodType?.addEventListener("change", syncMethodFields);
  syncMethodFields();
  root.querySelector("[data-dashboard-payout-method-cancel]")?.addEventListener("click", () => {
    resetPayoutMethodForm(root);
  });
  dashboardModalQueryAll(root, "[data-dashboard-payout-method-modal-close]").forEach((button) => {
    button.addEventListener("click", () => closePayoutMethodModal(root));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !payoutMethodModal(root)?.hidden) {
      closePayoutMethodModal(root);
    }
  });
  savedMethods?.addEventListener("click", (event) => {
    const target = event.target instanceof HTMLElement
      ? event.target.closest("[data-payout-method-edit]")
      : null;
    if (!target) return;
    const profile = root.querySelector("[data-dashboard-profile]");
    const methods = profile?.__customHousePayoutMethods || root.__customHousePayoutMethods || [];
    const method = methods.find((item) => item.id === target.dataset.payoutMethodEdit);
    if (method) {
      editPayoutMethod(root, method);
    } else {
      showDashboardToast(root, dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_we_could_not_open_this_payout_method_refresh_d9a7dd"), "error");
    }
  });
  methodModalForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(methodModalForm);
    const payoutMethodId = String(formData.get("payoutMethodId") || "");
    const details = Object.fromEntries(formData.entries());
    const message = dashboardModalQuery(root, "[data-dashboard-payout-method-modal-message]");
    try {
      if (message) {
        message.hidden = false;
        message.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_saving_changes_3cd421");
        message.classList.remove("customhouse-error", "customhouse-success");
      }
      await savePayoutMethod({
        payoutMethodId,
        type: String(formData.get("type") || "PAYPAL"),
        isDefault: formData.get("isDefault") === "on",
        details,
      });
      if (typeof refreshDashboard === "function") {
        await refreshDashboard({ quiet: true });
      }
      closePayoutMethodModal(root);
      showDashboardToast(root, dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_payout_method_updated_successfully_3d9cd7"), "success");
    } catch (error) {
      if (message) {
        message.hidden = false;
        message.textContent = error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_unable_to_update_payout_method_6bbafa");
        message.classList.add("customhouse-error");
      } else {
        showDashboardToast(
          root,
          error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_unable_to_update_payout_method_6bbafa"),
          "error",
        );
      }
    }
  });
  methodForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(methodForm);
    const type = String(formData.get("type") || "PAYPAL");
    const payoutMethodId = String(formData.get("payoutMethodId") || "");
    const details = Object.fromEntries(formData.entries());
    const saveMessage = root.querySelector("[data-dashboard-payout-method-save-message]");
    try {
      if (saveMessage) {
        saveMessage.hidden = false;
        saveMessage.textContent = dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_saving_payout_method_862428");
      }
      await savePayoutMethod({
        payoutMethodId,
        type,
        isDefault: formData.get("isDefault") === "on",
        details,
      });
      resetPayoutMethodForm(root);
      if (typeof refreshDashboard === "function") {
        await refreshDashboard({ quiet: true });
      }
      if (saveMessage) {
        saveMessage.hidden = true;
        saveMessage.textContent = "";
      }
      showDashboardToast(
        root,
        payoutMethodId ? dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_payout_method_updated_successfully_3d9cd7") : dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_payout_method_saved_successfully_1a69db"),
        "success",
      );
    } catch (error) {
      if (saveMessage) saveMessage.hidden = true;
      showDashboardToast(
        root,
        error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.dashboard_states_and_errors_unable_to_save_payout_method_745deb"),
        "error",
      );
    }
  });
  const requestForm = root.querySelector("[data-dashboard-payout-request-form]");
  requestForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(requestForm);
    try {
      const payoutMethodId = String(formData.get("payoutMethodId") || "");
      if (!payoutMethodId) {
        throw new Error(dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_add_a_payout_method_before_requesting_a_withdrawal_6e6c47"));
      }
      await requestPayout({
        payoutMethodId,
        currency: String(formData.get("currency") || ""),
        amount: String(formData.get("amount") || ""),
        creatorNote: String(formData.get("creatorNote") || ""),
      });
      requestForm.reset();
      if (typeof refreshDashboard === "function") {
        await refreshDashboard({ quiet: true });
      }
      showDashboardToast(root, dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_withdrawal_request_submitted_successfully_375379"), "success");
    } catch (error) {
      showDashboardToast(
        root,
        error instanceof Error ? error.message : dashboardTranslate("creator_dashboard_extended.withdrawals_and_payouts_unable_to_request_withdrawal_a4a9e8"),
        "error",
      );
    }
  });
}

function renderDashboard(root, view, refreshDashboard) {
  const loading = root.querySelector("[data-dashboard-loading]");
  if (view.state === "LOADING_COMPLETE") {
    if (loading) loading.hidden = true;
    return;
  }
  root.dataset.dashboardState = view.state.toLowerCase();
  if (loading) loading.hidden = !view.loading;
  const message = root.querySelector("[data-dashboard-message]");
  if (message) {
    if (message.dataset.toast === "true" && view.state === "APPROVED") {
      message.hidden = false;
    } else {
      const showStatusMessage = !["LOADING", "APPROVED"].includes(view.state);
      message.hidden = !showStatusMessage;
      message.textContent = showStatusMessage ? view.message : "";
      message.dataset.toast = "";
      message.dataset.tone = "";
      message.classList.toggle("customhouse-error", view.state === "API_ERROR");
      message.classList.remove("customhouse-success");
    }
  }
  const login = root.querySelector("[data-dashboard-login]");
  const apply = root.querySelector("[data-dashboard-apply]");
  if (login) login.hidden = view.state !== "LOGGED_OUT";
  if (apply) {
    apply.hidden = ![
      "NOT_APPLIED",
      "APPLICATION_NOT_SUBMITTED",
      "CREATOR_RECORD_MISSING",
      "REJECTED",
    ].includes(view.state);
  }

  dashboardState(root).creatorView = view.data || { status: view.state };
  const profile = root.querySelector("[data-dashboard-profile]");
  if (!profile) return;
  profile.hidden = view.state !== "APPROVED";
  if (view.state !== "APPROVED") {
    renderCreatorNotifications(root);
    return;
  }
  dashboardState(root).creatorView = view.data;
  renderCreatorNotifications(root);
  const displayName =
    view.data.displayName ||
    view.data.legalName ||
    [root.dataset.shopifyFirstName, root.dataset.shopifyLastName].filter(Boolean).join(" ") ||
    dashboardTranslate("creator_dashboard_extended.account_creator_c48ab2");
  const profileImageUrl = view.data.profileImageUrl;
  const heading = root.querySelector("[data-dashboard-heading]");
  if (heading) {
    heading.textContent = displayName;
    heading.setAttribute("aria-label", dashboardTranslate("creator_dashboard_extended.dashboard_rendering_and_uploads_value_creator_dashboard_overview_fef17c", { dynamic: displayName }));
  }
  root.querySelectorAll("[data-dashboard-top-name]").forEach((item) => {
    item.textContent = displayName;
  });
  root.querySelectorAll("[data-dashboard-top-initials]").forEach((item) => {
    item.textContent = initials(displayName);
  });
  const name = profile.querySelector("[data-dashboard-name]");
  if (name) name.textContent = displayName;
  const heroStatus = root.querySelector("[data-dashboard-hero-status]");
  if (heroStatus) {
    heroStatus.textContent =
      view.data.status === "APPROVED"
        ? dashboardTranslate("creator_dashboard_extended.account_approved_creator_30d25f")
        : titleCaseStatus(view.data.status || "APPROVED");
    heroStatus.hidden = false;
  }
  const fallback = profile.querySelector("[data-dashboard-avatar-fallback]");
  if (fallback) fallback.textContent = initials(displayName);
  const accountFallback = profile.querySelector("[data-dashboard-account-avatar-fallback]");
  if (accountFallback) accountFallback.textContent = initials(displayName);
  const overview = view.data.overview || {};
  profile.querySelectorAll("[data-dashboard-total-sales]").forEach((totalSales) => {
    totalSales.textContent =
      overview.totalSales == null ? dashboardTranslate("creator_dashboard_extended.dashboard_overview_not_configured_a0e419") : String(overview.totalSales);
  });
  profile.querySelectorAll("[data-dashboard-total-earnings]").forEach((totalEarnings) => {
    totalEarnings.textContent =
      overview.totalEarnings == null
        ? dashboardTranslate("creator_dashboard_extended.dashboard_overview_not_configured_a0e419")
        : String(overview.totalEarnings);
  });
  profile.querySelectorAll("[data-dashboard-product-earnings]").forEach((productEarnings) => {
    productEarnings.textContent =
      overview.productEarnings == null
        ? "0.00 kr"
        : String(overview.productEarnings);
  });
  profile.querySelectorAll("[data-dashboard-referral-earnings-total]").forEach((referralEarnings) => {
    referralEarnings.textContent =
      overview.referralEarnings == null
        ? "0.00 kr"
        : String(overview.referralEarnings);
  });
  profile.querySelectorAll("[data-dashboard-commission-rate]").forEach((commissionRate) => {
    commissionRate.textContent =
      overview.commissionRatePercent == null
        ? dashboardTranslate("creator_dashboard_extended.dashboard_overview_not_configured_a0e419")
        : `${overview.commissionRatePercent}%`;
  });
  profile.querySelectorAll("[data-dashboard-orders]").forEach((orders) => {
    orders.textContent =
      overview.ordersCount == null ? dashboardTranslate("creator_dashboard_extended.dashboard_overview_not_configured_a0e419") : String(overview.ordersCount);
  });
  renderEarningsCharts(root, overview);
  profile.querySelectorAll("[data-dashboard-items-sold]").forEach((itemsSold) => {
    itemsSold.textContent = String(overview.itemsSoldCount ?? 0);
  });
  const collections = profile.querySelector("[data-dashboard-collections]");
  const products = profile.querySelector("[data-dashboard-products]");
  if (collections) collections.textContent = String(overview.collectionsCount ?? 0);
  if (products) products.textContent = String(overview.publishedProductsCount ?? 0);
  if (root.dataset.relatedDashboardLoaded !== "true") {
    root.dataset.relatedDashboardLoaded = "true";
    afterFirstPaint(() => refreshCreatorProducts(profile));
    afterFirstPaint(() => refreshCreatorBaseProducts(root));
  }
  const bio = profile.querySelector("[data-dashboard-bio]");
  const bioText = view.data.bio || "";
  if (bio) {
    bio.textContent = bioText;
    bio.hidden = !bioText;
  }
  const image = profile.querySelector("[data-dashboard-image]");
  if (!showProfileImage(image, profileImageUrl, `${displayName} profile`)) {
    image.hidden = true;
  }
  const accountImage = profile.querySelector("[data-dashboard-account-image]");
  if (!showProfileImage(accountImage, profileImageUrl, `${displayName} profile`)) {
    accountImage.hidden = true;
  }
  const publicLink = profile.querySelector("[data-dashboard-public-link]");
  const storeCopyUrl = view.data.collectionUrl
    ? new URL(view.data.collectionUrl, window.location.origin).href
    : "";
  if (publicLink) {
    publicLink.textContent = storeCopyUrl
      ? storeCopyUrl.replace(/^https?:\/\//, "")
      : `customhouse.se/${view.data.handle || ""}`;
    publicLink.href = view.data.collectionUrl || "/";
    publicLink.hidden = !view.data.handle && !view.data.collectionUrl;
  }
  const viewStore = profile.querySelector("[data-dashboard-view-store]");
  if (viewStore) {
    viewStore.hidden = !view.data.collectionUrl;
    if (view.data.collectionUrl) viewStore.href = view.data.collectionUrl;
  }
  bindStoreCopy(root, storeCopyUrl, profile.querySelector("[data-dashboard-copy-store-message]"));
  bindStoreShare(
    root,
    storeCopyUrl,
    dashboardTranslate("creator_dashboard.share_collection", { name: displayName }),
  );
  const socialLink = profile.querySelector("[data-dashboard-social-link]");
  const portfolioUrl =
    firstProfileLink(view.data.socialLinksJson) ||
    view.data.portfolioUrl ||
    "";
  if (socialLink) {
    socialLink.textContent = portfolioUrl;
    socialLink.href = portfolioUrl || "#";
    socialLink.hidden = !portfolioUrl?.startsWith("https://");
  }
  const collection = profile.querySelector("[data-dashboard-collection]");
  if (collection) {
    collection.hidden = !view.data.collectionUrl;
    if (view.data.collectionUrl) collection.href = view.data.collectionUrl;
  }
  renderAccountDetails(
    profile,
    root,
    view.data,
    displayName,
    portfolioUrl,
    storeCopyUrl || view.data.collectionUrl || "",
  );
  hydrateCollectionBannerManager(root, view.data);
  const newProduct = profile.querySelector("[data-dashboard-new-product]");
  const manageCollection = profile.querySelector("[data-dashboard-manage-collection]");
  const viewSubmissions = profile.querySelector("[data-dashboard-view-submissions]");
  const viewProducts = profile.querySelector("[data-dashboard-view-products]");
  [newProduct, manageCollection, viewSubmissions, viewProducts].forEach((link) => {
    if (link && view.data.collectionUrl && "href" in link) link.href = view.data.collectionUrl;
  });
  const referral = referralFor(view.data.referralCode || view.data.handle);
  profile.querySelectorAll("[data-dashboard-referral-link]").forEach((referralInput) => {
    referralInput.value = referral.url;
  });
  profile.querySelectorAll("[data-dashboard-referral-code]").forEach((referralCode) => {
    referralCode.textContent = referral.code;
  });
  renderReferralFinancials(profile, view.data.referrals || {});
  renderPayouts(profile, view.data.payouts || {});
  bindPayoutForms(root, refreshDashboard);
  bindReferralCopy(root, referral.url, root.querySelector("[data-dashboard-message]"));
  const topProducts = Array.isArray(view.data.topSellingProducts)
    ? view.data.topSellingProducts
    : [];
  const topProductsList = profile.querySelector("[data-dashboard-top-products]");
  const topProductsEmpty = profile.querySelector(
    "[data-dashboard-top-products-empty]",
  );
  renderTopProducts(topProductsList, topProductsEmpty, topProducts);
  renderRecentSubmissionsFromProducts(root, dashboardState(root).creatorProducts || []);
}

async function refreshUploadedProfileImage(root, avatar, message) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    try {
      const dashboard = await requestDashboard();
      const imageUrl = dashboard?.profileImageUrl;
      if (showProfileImage(avatar, imageUrl, dashboardTranslate("creator_dashboard_extended.profile_editor_creator_profile_picture_29189e"))) {
        message.textContent = dashboardTranslate("creator_dashboard_extended.dashboard_rendering_and_uploads_profile_picture_uploaded_successfully_7e721b");
        return;
      }
    } catch {
      break;
    }
  }
  message.textContent =
    dashboardTranslate("creator_dashboard_extended.dashboard_rendering_and_uploads_profile_picture_uploaded_it_may_take_a_moment_942013");
}

function enableDashboardStatCards(root) {
  root.querySelectorAll(".customhouse-dashboard-stat").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (
        event.target.closest(
          "summary,a,button,input,select,textarea,label",
        )
      ) {
        return;
      }
      card.open = !card.open;
    });
  });
}

function bindAccountMobileSections(root) {
  root.querySelectorAll("[data-dashboard-account-toggle]").forEach((button) => {
    const header = button.closest(".customhouse-account-section-heading");
    const section = button.closest(
      ".customhouse-account-details, .customhouse-profile-actions",
    );
    if (!header || !section) return;

    const toggleSection = () => {
      if (!window.matchMedia("(max-width: 600px)").matches) return;
      const expanded = !section.classList.contains("is-mobile-open");
      section.classList.toggle("is-mobile-open", expanded);
      button.setAttribute("aria-expanded", String(expanded));
      const icon = button.querySelector(".material-symbols-outlined");
      if (icon) icon.textContent = expanded ? "expand_more" : "chevron_right";
    };

    header.addEventListener("click", toggleSection);
  });
}

async function initializeDashboardRoot(root) {
    if (root.dataset.customhouseInitialized === "true") return;
    root.dataset.customhouseInitialized = "true";
    try {
      await loadDashboardLocaleCatalogs(root);
      root.dataset.dashboardLocalizationStatus = "ready";
    } catch {
      root.dataset.dashboardLocalizationStatus = "error";
      const loading = root.querySelector("[data-dashboard-loading]");
      const message = root.querySelector("[data-dashboard-message]");
      if (loading) loading.hidden = true;
      if (message) {
        message.hidden = false;
        message.textContent = dashboardStateText(
          activeDashboardLocale(root),
          "localeLoadError",
        );
        message.classList.add("customhouse-error");
      }
      return;
    }
    localizeDashboardStaticContent(root);
    portalDashboardModals(root);
    enableDashboardStatCards(root);
    bindAccountMobileSections(root);
    bindDashboardMobileNav(root);
    bindDashboardTabs(root);
    let latestDashboardData = {};
    const emitDashboard = (view) => {
      try {
        if (view?.data) latestDashboardData = view.data;
        renderDashboard(root, view, refreshDashboard);
      } catch {
        const loading = root.querySelector("[data-dashboard-loading]");
        const message = root.querySelector("[data-dashboard-message]");
        if (loading) loading.hidden = true;
        if (message) {
          message.hidden = false;
          message.textContent = dashboardStateText(dashboardLocale(), "displayError");
          message.classList.add("customhouse-error");
        }
      }
    };
    const refreshDashboard = (options = {}) =>
      loadDashboardState(
        () => requestDashboard({ sync: Boolean(options.sync) }),
        emitDashboard,
        { quiet: Boolean(options.quiet), locale: dashboardLocale() },
      );
    bindProfileUpdateModal(root, refreshDashboard, () => latestDashboardData);
    bindCreatorAccountDeactivation(root, refreshDashboard);
    bindCreatorNotifications(root);
    bindCollectionBannerManager(root, refreshDashboard, () => latestDashboardData);
    bindPitchPrintManager(root);
    bindCreatorDesignActions(root);
    bindCreatorProductSubmission(root);
    bindDesignReviewModal(root);
    bindSubmitFeedbackModal(root);
    bindMyDesignsUx(root);
    void claimPendingReferralCookie();
    void refreshDashboard();
    const form = root.querySelector("[data-dashboard-image-form]");
    const message = root.querySelector("[data-dashboard-image-message]");
    const input = form?.querySelector("[data-dashboard-image-input]");
    const avatar = root.querySelector("[data-dashboard-image]");
    input?.addEventListener("change", () => {
      const file = input.files?.[0];
      if (!file) return;
      avatar.src = URL.createObjectURL(file);
      avatar.alt = dashboardStateText(dashboardLocale(), "selectedImage");
      avatar.hidden = false;
      message.textContent = dashboardStateText(dashboardLocale(), "imageSelected");
    });
    form?.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!input?.files?.length) {
        message.textContent = dashboardStateText(dashboardLocale(), "chooseImage");
        return;
      }
      message.textContent = dashboardStateText(dashboardLocale(), "uploading");
      try {
        const uploaded = await uploadProfileImage(form);
        if (
          showProfileImage(
            avatar,
            uploaded?.profileImageUrl,
            dashboardTranslate("creator_dashboard_extended.profile_editor_creator_profile_picture_29189e"),
          )
        ) {
          message.textContent =
            dashboardTranslate("creator_dashboard_extended.dashboard_rendering_and_uploads_profile_picture_uploaded_successfully_7e721b");
        } else {
          await refreshUploadedProfileImage(root, avatar, message);
        }
      } catch {
        message.textContent =
          dashboardTranslate("creator_dashboard_extended.dashboard_rendering_and_uploads_profile_picture_could_not_be_uploaded_use_a_4d282a");
      }
    });
    root.querySelectorAll("[data-dashboard-remove-image], [data-profile-modal-remove-photo]").forEach((button) => {
      button.addEventListener("click", async () => {
        const modalMessage = dashboardModalQuery(root, "[data-dashboard-profile-modal-message]");
        const targetMessage = button.matches("[data-profile-modal-remove-photo]")
          ? modalMessage
          : message;
        try {
          await removeProfilePhoto(root, targetMessage);
          if (typeof refreshDashboard === "function") {
            await refreshDashboard({ quiet: true });
          }
        } catch {
          if (targetMessage) {
            targetMessage.hidden = false;
            targetMessage.textContent = dashboardTranslate("creator_dashboard_extended.dashboard_rendering_and_uploads_profile_photo_could_not_be_removed_please_try_eb4166");
          }
        }
      });
    });
}

if (typeof document !== "undefined") {
  document.querySelectorAll("[data-customhouse-dashboard]").forEach((root) => {
    void initializeDashboardRoot(root);
  });
}
