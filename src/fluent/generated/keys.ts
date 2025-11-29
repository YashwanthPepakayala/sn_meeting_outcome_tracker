import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    action_item_assigned_notification: {
                        table: 'sys_script'
                        id: '2f6313296f7146aea1367a9f2881c326'
                    }
                    'App.css': {
                        table: 'sys_ux_theme_asset'
                        id: '4bb40757e3134a1a815fe38f43260301'
                        deleted: true
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'fe293e79f01745f38e12e9a58e3fa8b8'
                    }
                    daily_reminder_check: {
                        table: 'sysauto_script'
                        id: 'fbd8d63b8b254d27842242997746960a'
                    }
                    meeting_tracker_main: {
                        table: 'sys_ui_page'
                        id: 'a938481d6e2646199486a1e3cc5f345e'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '17e906cacc5e4197b6eadf461b17e9ed'
                    }
                    'src_server_action-item-notifications_js': {
                        table: 'sys_module'
                        id: 'e76252a031104f149fe68e742588adb3'
                    }
                    'src_server_reminder-system_js': {
                        table: 'sys_module'
                        id: '9c6921d10eaf4cbbb54b0c146583e711'
                    }
                    'x_1472516_meet_tra/main': {
                        table: 'sys_ux_lib_asset'
                        id: 'a3603f842d6845f0846e0cce856ae385'
                        deleted: true
                    }
                    'x_1472516_meet_tra/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '744871f95ae3457a98d8e8c529abf9c7'
                        deleted: true
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '004265cfd96243a29e56145d035621fe'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '021f8beb8e524a1088ac07e275214c83'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '025423e834054c418254ac5ca2341e39'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'status'
                            value: 'completed'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '02d156671cb4404fae09b89390f2ac9c'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '02d19f9120c043af8745d786e3273989'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '05208f5de0284ef7961b02c850cdff47'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '05a49a2f7a0340cda91b34c247cd9b78'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'is_reversible'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0614ed66f0a044c58fc909a70dcc3732'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '082d0341e0b749b196d890d69428b29f'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'progress_percentage'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '08f39d7e710d418082d09573863f7938'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '099980ccb4cf4408b9e0afff9c315431'
                        key: {
                            role: {
                                id: '74150baeca84480487a3b5a7871a7816'
                                key: {
                                    name: 'x_1472516_meet_tra.meeting_admin'
                                }
                            }
                            contains: {
                                id: '17403d0f9df74b09b33427d17832422d'
                                key: {
                                    name: 'x_1472516_meet_tra.meeting_organizer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0cbdb34caf8c4511bac029e485680306'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0cc12ed0820040848f54cff7676b9cc7'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ece987d957a4db88ea56b806e091420'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'meeting'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0fc630a4e1904a7c9e2aa901bfbb9cdb'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'category'
                            value: 'research'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '11cdf81b1f6a4d1ca31514de72472082'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'actual_hours'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '14d2a44b4c63475d860de55a64524dd3'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'decision_title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '17403d0f9df74b09b33427d17832422d'
                        key: {
                            name: 'x_1472516_meet_tra.meeting_organizer'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1b0c7784a9e84f14a224ef1bf9de181c'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'is_recurring'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1b68dc3da7cb4799b0171fcfe6ee1873'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'priority'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1e45b92f5a3042e6b536b046d38f52ab'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1e7f3237e6894a579a77c78bed766a94'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'priority'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '22b989c11c694344b7027bb5365a4017'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'impact'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '23899220d5504db4b2b8f54a76ed0ae6'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '254a590bea924e42b40d803f75037faf'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'status'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2676aa7ac9ad4b428c716cbcb389b7c7'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '28cea342b1b545658169db75dc402352'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'meeting'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3188ecd66d5648acb15df8ebfe703c5f'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_type'
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '32489cab0c7b4b82bb2555ad7fdd4c05'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'impact'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32572f25945a452c8d4379549697e624'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'organizer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3310f62e4ddb48de8e938590f809b132'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3334001eb6c94cb499b308944a4a34bf'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '36345b03b15e4819a59d633b0e6f53c4'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'decision_maker'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '394fd85f64094f94b415b992e66c4aab'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'status'
                            value: 'planned'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3a9541fd4ed5472e991e1e4f3327bba3'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3ff1e92123c249fd8cc8fc133c52823e'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'decision_maker'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '412fe71b2e4e4a31ad71e3704e3cbe81'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'status'
                            value: 'not_started'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '42886da934e34f948d30124c80e959c3'
                        key: {
                            name: 'x_1472516_meet_tra.meeting_user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '42bb76ced7634afaa26e3a69d89afe6c'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'stakeholders_affected'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '45feae94747d48429836d5155ced531e'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'dependencies'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4a76dbf3ba4e4839ab90a461db08d4ef'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ba2898263224019a53a0bd19855fb76'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'follow_up_required'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4bbbb7e02faa4df9b1d90efd6fccadff'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'decision_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5024df3c64a3400b8bbe5f6d419cd929'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_type'
                            value: 'retrospective'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5076a4c18d984bc0873e56f1a1cb286a'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'impact'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5251d6901513407eae2868c9e92496f0'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'decision_description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '525d60112b6548babfec548929b6cc7d'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '52bdda7c570341f5a9a670c5ac7aa610'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'category'
                            value: 'approval'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '54caeebd357f48ad82f04f4da8bec3ba'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'estimated_hours'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5810afd338a64dae96bd6d4e11b695de'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'is_reversible'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5f0c7f85f1f041ac82e79b33dd81a8d0'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '62c90d265a6d47fc84027a7d4f11d2fe'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'priority'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '63980db74ff946eba07921239afbd3c5'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '674796d3cdfd4c34b82a5be9649ea090'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'due_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d2699eb2b34494694fc78cab807eb79'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '72f0d5efbe2245e0b665535d986b8606'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'estimated_hours'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '74150baeca84480487a3b5a7871a7816'
                        key: {
                            name: 'x_1472516_meet_tra.meeting_admin'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '74517ac24122469aa02e96a87db1fddb'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'status'
                            value: 'rejected'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '751822fdcbe04092bb32d06b5af5ca44'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_notes'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '771f3de60a8a411eb1eb3ef06735e681'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '778a91aafd8847ff91f4ef6773714e60'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'category'
                            value: 'documentation'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '787627d1fe3347f8abc993d90f28dac9'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '796839fbd16a4849859bea8c6ce6b258'
                        key: {
                            role: {
                                id: '74150baeca84480487a3b5a7871a7816'
                                key: {
                                    name: 'x_1472516_meet_tra.meeting_admin'
                                }
                            }
                            contains: {
                                id: '42886da934e34f948d30124c80e959c3'
                                key: {
                                    name: 'x_1472516_meet_tra.meeting_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7c36432658774513ba479b38b4ebffb7'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'decision_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8004c5f8840640f0acf459fa156b3adf'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '82fe6da3d5e54d60beefd8446215bbff'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_type'
                            value: 'standup'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8729a2c2feee4bb586766b84deee7b4c'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'decision_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8ab523621706402a87fabb040b2b7464'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_type'
                            value: 'review'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9079515bd4494fd499d5f1c16f6020ee'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'attendees'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '909871fe2b9449a29c916073384887a2'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'category'
                            value: 'meeting'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '959493e3689e4523b988cec1bff4e681'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'status'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '99dd5fc3c4384b6eade53acb6479eaa2'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'stakeholders_affected'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '9a5ad3e3eb2240af930c165a2a5f0ee4'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9acc502960d742a8ad7035e1fbf6586f'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '9d503341c95f45b69f9c87142579b540'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a9a5395648b94584aa715439791a3033'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aa9cee60a3e84c4abb1040cdb76c509d'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'af9f9ee1891d498aafcd29bffc4d931f'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'actual_hours'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b16bb3d8e3e54f30bfff7170d3eeb41d'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'status'
                            value: 'implemented'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b4ab44b078c84968801deb7d3aad5a84'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_type'
                            value: 'planning'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b578891709804d888b82fe662293eb25'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'is_recurring'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b7b421b6e9a04fad89be5d9e0f9eaaa9'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'dependencies'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bb24f3ecf9224daeaa1308f80f8d6396'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'duration_minutes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bbeb68446d8a4a0c929dd70c8374ea81'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'decision_title'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bd88903cc79d4ea6b2ec63389c72f470'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'impact'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bdaa4a2fbb2c4a83a676d6c6e246a77a'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'due_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bdac3d300f994da9a3a4f47e281047ab'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'meeting'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c0d22d8ca7a846b7be4bb0c8d80eb548'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'recording_url'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c2264b1312ed46c0bfa7f96a207ce661'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'progress_percentage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c31f7022ed334630998ce8933102b19b'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c50a099aa3e84d1e9f7d1da8497e1f3f'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'recording_url'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c7962aeb6a4c4d5e9c335a9c28303ef9'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'priority'
                            value: 'urgent'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7a1a55360384f8ca4965752da5a3e13'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c84be6366fda48cfbe254565aec731c6'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cf9966ba8b8644cba2944e953c9d2c85'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd0007ce8aade45a2bbe0e06072224fc1'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd0d97a3a4dba4f5fa6cc223389217d26'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'deliverable'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd56014200acb449c9840278bb55fb9b7'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd6218612c85846a8a0f591a1b346a892'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd8226fb21f8a4e79a30d814dc169dcf6'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'category'
                            value: 'task'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd867ba1c3ed74e13bd3363d94877399e'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd8e64b9cf6d0492283b9aac8867118fd'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'da33e8a9658a4bb2883cf3a47e36dc23'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'status'
                            value: 'approved'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'df1d78dcfaf247e19fd0c675f145233a'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'follow_up_required'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e0d7b7b36ef34ec1b68d63ad67cd07b4'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'status'
                            value: 'blocked'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e163c62841624edc9bcbda8599208ea8'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'impact'
                            value: 'critical'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e37230433641473eba63da604acd5bf6'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'meeting_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e4123f9c1aa54badb782ce7fc280b57b'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'impact'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e456feb75d2d4e7997641f0e35809222'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'organizer'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e49f6eb037e749c986150efdab5423b6'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'status'
                            value: 'completed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5da465adeef46199334a1fb7a516878'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'meeting'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e650e8c983ff475489ef897253658f0a'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e775a87e0cfc42afa03a74cb090f7119'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'attendees'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e86feda269ca4bbea85f9ab4520852a8'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'category'
                            value: 'communication'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eb68d1a3fc6341089e9fad2999cfe774'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'deliverable'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ebb39915cbeb4f0990f6e1a4cad51c3a'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'duration_minutes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ecd0ddfc591b4354b612eefa12a129f1'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ece918a47627406a8556dc743c33fa79'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f430e81487b144bfbe219e65c9eaa6f1'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f5251b3700374441bcc89abc434f6d7e'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'status'
                            value: 'on_hold'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'f62d31cf5e114d79972a2685d49bd2b3'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'f635e1cbfa5a44c2acace73788244c2a'
                        key: {
                            role: {
                                id: '17403d0f9df74b09b33427d17832422d'
                                key: {
                                    name: 'x_1472516_meet_tra.meeting_organizer'
                                }
                            }
                            contains: {
                                id: '42886da934e34f948d30124c80e959c3'
                                key: {
                                    name: 'x_1472516_meet_tra.meeting_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f6942d25aa354b4ab8025815dcbe3f94'
                        key: {
                            name: 'x_1472516_meet_tra_action_item'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fe945291515d4b8e8f8f36530e10931f'
                        key: {
                            name: 'x_1472516_meet_tra_decision'
                            element: 'status'
                            value: 'proposed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'febae19f0aa345a09aacd9af4c61c76d'
                        key: {
                            name: 'x_1472516_meet_tra_meeting'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
