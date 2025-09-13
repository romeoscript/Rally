/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/rallypoint.json`.
 */
export type Rallypoint = {
  "address": "66ERK8YFS1WFuVnr3WgoGWVUvfQ4qWXy1GVcF3TiExtC",
  "metadata": {
    "name": "rallypoint",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "claimTokens",
      "discriminator": [
        108,
        216,
        210,
        231,
        0,
        212,
        42,
        64
      ],
      "accounts": [
        {
          "name": "globalState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  108,
                  111,
                  98,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "participant",
          "docs": [
            "The participant claiming their tokens"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  97,
                  114,
                  116,
                  105,
                  99,
                  105,
                  112,
                  97,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "participant.wallet",
                "account": "participant"
              }
            ]
          }
        },
        {
          "name": "buyer",
          "docs": [
            "The buyer/claimer"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "mint",
          "docs": [
            "The mint of the tokens being claimed"
          ]
        },
        {
          "name": "buyerTokenAccount",
          "docs": [
            "The buyer's token account to receive the claimed tokens"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "buyer"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "programAuthority",
          "docs": [
            "The program's authority PDA that holds the tokens"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "programTokenAccount",
          "docs": [
            "The program's token account holding the tokens to distribute"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "programAuthority"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": []
    },
    {
      "name": "claimVestedTokens",
      "discriminator": [
        165,
        219,
        11,
        0,
        187,
        52,
        142,
        199
      ],
      "accounts": [
        {
          "name": "vestingSchedule",
          "writable": true
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "beneficiaryTokenAccount",
          "writable": true
        },
        {
          "name": "beneficiary",
          "signer": true,
          "relations": [
            "vestingSchedule"
          ]
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": []
    },
    {
      "name": "createVestingSchedule",
      "discriminator": [
        195,
        30,
        184,
        253,
        77,
        154,
        187,
        66
      ],
      "accounts": [
        {
          "name": "vestingSchedule",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  101,
                  115,
                  116,
                  105,
                  110,
                  103,
                  45,
                  115,
                  99,
                  104,
                  101,
                  100,
                  117,
                  108,
                  101
                ]
              },
              {
                "kind": "arg",
                "path": "beneficiary"
              }
            ]
          }
        },
        {
          "name": "globalState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  108,
                  111,
                  98,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "multisig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  117,
                  108,
                  116,
                  105,
                  115,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "beneficiary"
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "beneficiary",
          "type": "pubkey"
        },
        {
          "name": "totalAmount",
          "type": "u64"
        },
        {
          "name": "cliffMinutes",
          "type": "u16"
        },
        {
          "name": "vestingHours",
          "type": "u8"
        },
        {
          "name": "scheduleType",
          "type": {
            "defined": {
              "name": "vestingType"
            }
          }
        },
        {
          "name": "signatures",
          "type": {
            "vec": "pubkey"
          }
        }
      ]
    },
    {
      "name": "initialize",
      "discriminator": [
        175,
        175,
        109,
        31,
        13,
        152,
        155,
        237
      ],
      "accounts": [
        {
          "name": "globalState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  108,
                  111,
                  98,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "multisig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  117,
                  108,
                  116,
                  105,
                  115,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "saleConfigPhase1",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  1
                ]
              }
            ]
          }
        },
        {
          "name": "saleConfigPhase2",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  2
                ]
              }
            ]
          }
        },
        {
          "name": "saleConfigPhase3",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  3
                ]
              }
            ]
          }
        },
        {
          "name": "mint",
          "writable": true
        },
        {
          "name": "programAuthority",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "multisigOwners",
          "type": {
            "vec": "pubkey"
          }
        },
        {
          "name": "threshold",
          "type": "u8"
        },
        {
          "name": "availableTokens",
          "type": {
            "array": [
              "pubkey",
              2
            ]
          }
        },
        {
          "name": "pythPriceKey",
          "type": "pubkey"
        },
        {
          "name": "treasuryWallet",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "pauseSale",
      "discriminator": [
        120,
        107,
        163,
        108,
        19,
        201,
        121,
        223
      ],
      "accounts": [
        {
          "name": "globalState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  108,
                  111,
                  98,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "multisig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  117,
                  108,
                  116,
                  105,
                  115,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "purchaseTokensWithSol",
      "discriminator": [
        201,
        116,
        194,
        155,
        196,
        234,
        179,
        122
      ],
      "accounts": [
        {
          "name": "saleConfigPhase1",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  1
                ]
              }
            ]
          }
        },
        {
          "name": "saleConfigPhase2",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  2
                ]
              }
            ]
          }
        },
        {
          "name": "saleConfigPhase3",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  3
                ]
              }
            ]
          }
        },
        {
          "name": "globalState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  108,
                  111,
                  98,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "buyer",
          "writable": true,
          "signer": true
        },
        {
          "name": "treasuryWallet",
          "writable": true
        },
        {
          "name": "priceUpdate",
          "docs": [
            "Pyth price update account for SOL/USD"
          ]
        },
        {
          "name": "participant",
          "docs": [
            "Participant account to track wallet contributions"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  97,
                  114,
                  116,
                  105,
                  99,
                  105,
                  112,
                  97,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "buyer"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "phase",
          "type": "u8"
        },
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "purchaseTokensWithToken",
      "discriminator": [
        32,
        154,
        121,
        19,
        109,
        192,
        208,
        250
      ],
      "accounts": [
        {
          "name": "saleConfigPhase1",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  1
                ]
              }
            ]
          }
        },
        {
          "name": "saleConfigPhase2",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  2
                ]
              }
            ]
          }
        },
        {
          "name": "saleConfigPhase3",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  3
                ]
              }
            ]
          }
        },
        {
          "name": "mint",
          "writable": true,
          "relations": [
            "buyerTokenAccount",
            "treasuryWallet"
          ]
        },
        {
          "name": "buyerTokenAccount",
          "writable": true
        },
        {
          "name": "treasuryWallet",
          "writable": true
        },
        {
          "name": "globalState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  108,
                  111,
                  98,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "buyer",
          "writable": true,
          "signer": true
        },
        {
          "name": "programAuthority",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "participant",
          "docs": [
            "Participant account to track wallet contributions"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  97,
                  114,
                  116,
                  105,
                  99,
                  105,
                  112,
                  97,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "buyer"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": [
        {
          "name": "phase",
          "type": "u8"
        },
        {
          "name": "amount",
          "type": "u64"
        },
        {
          "name": "payOption",
          "type": {
            "defined": {
              "name": "payOption"
            }
          }
        }
      ]
    },
    {
      "name": "setSalePhase",
      "discriminator": [
        173,
        143,
        183,
        221,
        215,
        168,
        246,
        61
      ],
      "accounts": [
        {
          "name": "saleConfigPhase1",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  1
                ]
              }
            ]
          }
        },
        {
          "name": "saleConfigPhase2",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  2
                ]
              }
            ]
          }
        },
        {
          "name": "saleConfigPhase3",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  97,
                  108,
                  101,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              },
              {
                "kind": "const",
                "value": [
                  3
                ]
              }
            ]
          }
        },
        {
          "name": "globalState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  108,
                  111,
                  98,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "multisig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  117,
                  108,
                  116,
                  105,
                  115,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "phase",
          "type": "u8"
        }
      ]
    },
    {
      "name": "treasuryTransfer",
      "discriminator": [
        221,
        252,
        47,
        32,
        243,
        89,
        84,
        131
      ],
      "accounts": [
        {
          "name": "globalState"
        },
        {
          "name": "multisig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  117,
                  108,
                  116,
                  105,
                  115,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "programAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "treasuryAccount",
          "writable": true
        },
        {
          "name": "recipientAccount",
          "writable": true
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true,
          "relations": [
            "globalState"
          ]
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        },
        {
          "name": "purpose",
          "type": "string"
        },
        {
          "name": "signers",
          "type": {
            "vec": "pubkey"
          }
        }
      ]
    },
    {
      "name": "unpauseSale",
      "discriminator": [
        99,
        124,
        44,
        17,
        154,
        84,
        167,
        103
      ],
      "accounts": [
        {
          "name": "globalState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  108,
                  111,
                  98,
                  97,
                  108,
                  95,
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "multisig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  117,
                  108,
                  116,
                  105,
                  115,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    }
  ],
  "accounts": [
    {
      "name": "globalState",
      "discriminator": [
        163,
        46,
        74,
        168,
        216,
        123,
        133,
        98
      ]
    },
    {
      "name": "multisig",
      "discriminator": [
        224,
        116,
        121,
        186,
        68,
        161,
        79,
        236
      ]
    },
    {
      "name": "participant",
      "discriminator": [
        32,
        142,
        108,
        79,
        247,
        179,
        54,
        6
      ]
    },
    {
      "name": "priceUpdateV2",
      "discriminator": [
        34,
        241,
        35,
        99,
        157,
        126,
        244,
        205
      ]
    },
    {
      "name": "saleConfig",
      "discriminator": [
        86,
        47,
        71,
        156,
        87,
        152,
        149,
        246
      ]
    },
    {
      "name": "vestingSchedule",
      "discriminator": [
        130,
        200,
        173,
        148,
        39,
        75,
        243,
        147
      ]
    }
  ],
  "events": [
    {
      "name": "initializeEvent",
      "discriminator": [
        206,
        175,
        169,
        208,
        241,
        210,
        35,
        221
      ]
    },
    {
      "name": "purchaseEvent",
      "discriminator": [
        229,
        118,
        246,
        164,
        59,
        65,
        116,
        254
      ]
    },
    {
      "name": "saleEndedEvent",
      "discriminator": [
        214,
        45,
        104,
        156,
        204,
        165,
        113,
        18
      ]
    },
    {
      "name": "salePhaseConfiguredEvent",
      "discriminator": [
        201,
        43,
        116,
        195,
        194,
        214,
        162,
        88
      ]
    },
    {
      "name": "tokenClaimedEvent",
      "discriminator": [
        125,
        110,
        65,
        37,
        231,
        49,
        204,
        99
      ]
    },
    {
      "name": "treasuryTransferEvent",
      "discriminator": [
        167,
        138,
        111,
        204,
        227,
        217,
        76,
        225
      ]
    },
    {
      "name": "vestingDistributionEvent",
      "discriminator": [
        156,
        4,
        58,
        140,
        121,
        161,
        157,
        28
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "invalidBump",
      "msg": "Invalid bump seed"
    },
    {
      "code": 6001,
      "name": "tooManyOwners",
      "msg": "Too many multisig owners"
    },
    {
      "code": 6002,
      "name": "invalidThreshold",
      "msg": "Invalid multisig threshold"
    },
    {
      "code": 6003,
      "name": "invalidSalePhase",
      "msg": "Invalid sale phase"
    },
    {
      "code": 6004,
      "name": "invalidPrice",
      "msg": "Invalid token prices"
    },
    {
      "code": 6005,
      "name": "phaseMismatch",
      "msg": "Phase mismatch"
    },
    {
      "code": 6006,
      "name": "saleNotActive",
      "msg": "Sale not active"
    },
    {
      "code": 6007,
      "name": "saleTargetReached",
      "msg": "Sale target reached"
    },
    {
      "code": 6008,
      "name": "contributionLimitExceeded",
      "msg": "Contribution limit exceeded"
    },
    {
      "code": 6009,
      "name": "insufficientPayment",
      "msg": "Insufficient payment"
    },
    {
      "code": 6010,
      "name": "tokensStillLocked",
      "msg": "Tokens still locked"
    },
    {
      "code": 6011,
      "name": "noVestedTokens",
      "msg": "No vested tokens"
    },
    {
      "code": 6012,
      "name": "unauthorizedRecipient",
      "msg": "Unauthorized recipient"
    },
    {
      "code": 6013,
      "name": "unauthorizedClaimer",
      "msg": "Unauthorized claimer"
    },
    {
      "code": 6014,
      "name": "unauthorizedBeneficiary",
      "msg": "Unauthorized beneficiary"
    },
    {
      "code": 6015,
      "name": "platformNotLaunched",
      "msg": "Platform not launched"
    },
    {
      "code": 6016,
      "name": "invalidMint",
      "msg": "Invalid mint token"
    },
    {
      "code": 6017,
      "name": "unauthorized",
      "msg": "Unauthorized access"
    },
    {
      "code": 6018,
      "name": "saleTerminated",
      "msg": "Token sale terminated"
    },
    {
      "code": 6019,
      "name": "invalidAllocation",
      "msg": "Invalid allocation"
    },
    {
      "code": 6020,
      "name": "exceedsPhaseAllocation",
      "msg": "Exceeds phase allocation"
    },
    {
      "code": 6021,
      "name": "exceedsPresaleAllocation",
      "msg": "Exceeds presale allocation"
    },
    {
      "code": 6022,
      "name": "purchaseTooLarge",
      "msg": "Purchase too large"
    },
    {
      "code": 6023,
      "name": "saleStillActive",
      "msg": "Sale still active"
    },
    {
      "code": 6024,
      "name": "invalidPythAccount",
      "msg": "Invalid Pyth price account"
    },
    {
      "code": 6025,
      "name": "invalidPythPrice",
      "msg": "Invalid Pyth price"
    },
    {
      "code": 6026,
      "name": "insufficientSignatures",
      "msg": "Insufficient signatures"
    },
    {
      "code": 6027,
      "name": "invalidTargetRaise",
      "msg": "Invalid target raise"
    },
    {
      "code": 6028,
      "name": "pythPriceFeedError",
      "msg": "Failed to load Pyth price feed"
    },
    {
      "code": 6029,
      "name": "distributionPeriodEnded",
      "msg": "Distribution period has ended"
    },
    {
      "code": 6030,
      "name": "invalidAccountCount",
      "msg": "Invalid account count for batch processing"
    },
    {
      "code": 6031,
      "name": "vestingAlreadyInitialized",
      "msg": "Vesting schedule already initialized"
    },
    {
      "code": 6032,
      "name": "lockupPeriodActive",
      "msg": "Lockup period not completed"
    },
    {
      "code": 6033,
      "name": "invalidVestingParams",
      "msg": "Invalid vesting schedule parameters"
    },
    {
      "code": 6034,
      "name": "tokenTransferFailed",
      "msg": "Token transfer failed"
    },
    {
      "code": 6035,
      "name": "insufficientTokenBalance",
      "msg": "Insufficient token balance"
    },
    {
      "code": 6036,
      "name": "invalidBeneficiaryAccount",
      "msg": "Invalid beneficiary account"
    },
    {
      "code": 6037,
      "name": "invalidTokenAccount",
      "msg": "Invalid token account"
    },
    {
      "code": 6038,
      "name": "invalidParticipantData",
      "msg": "Invalid participant data"
    },
    {
      "code": 6039,
      "name": "invalidVestingData",
      "msg": "Invalid vesting schedule data"
    },
    {
      "code": 6040,
      "name": "accountAlreadyInitialized",
      "msg": "Account is already initialized"
    },
    {
      "code": 6041,
      "name": "batchSizeExceedsLimit",
      "msg": "Batch size exceeds limit"
    },
    {
      "code": 6042,
      "name": "distributionNotStarted",
      "msg": "Distribution not started"
    },
    {
      "code": 6043,
      "name": "distributionNotWithinPeriod",
      "msg": "Distribution not within period"
    },
    {
      "code": 6044,
      "name": "tooManyBeneficiaries",
      "msg": "Too many beneficiaries"
    },
    {
      "code": 6045,
      "name": "duplicateBeneficiary",
      "msg": "Duplicate beneficiary"
    },
    {
      "code": 6046,
      "name": "invalidCliffDuration",
      "msg": "Invalid cliff duration"
    },
    {
      "code": 6047,
      "name": "invalidVestingDuration",
      "msg": "Invalid vesting schedule duration"
    },
    {
      "code": 6048,
      "name": "beneficiaryKeyMismatch",
      "msg": "Beneficiary key mismatch"
    },
    {
      "code": 6049,
      "name": "overflow",
      "msg": "overflow"
    },
    {
      "code": 6050,
      "name": "invalidSignature",
      "msg": "Invalid signature"
    },
    {
      "code": 6051,
      "name": "operationsPaused",
      "msg": "Operations are paused"
    },
    {
      "code": 6052,
      "name": "exceedsMaxContribution",
      "msg": "Purchase exceeds maximum contribution limit"
    },
    {
      "code": 6053,
      "name": "belowMinimumThreshold",
      "msg": "Purchase below minimum threshold"
    },
    {
      "code": 6054,
      "name": "saleNotEnded",
      "msg": "Sale has not ended yet"
    },
    {
      "code": 6055,
      "name": "distributionWindowExpired",
      "msg": "Distribution window has expired"
    },
    {
      "code": 6056,
      "name": "noTokensToClaim",
      "msg": "No tokens available to claim"
    },
    {
      "code": 6057,
      "name": "insufficientTokens",
      "msg": "Insufficient tokens in program account"
    },
    {
      "code": 6058,
      "name": "invalidBeneficiary",
      "msg": "Invalid beneficiary"
    },
    {
      "code": 6059,
      "name": "phaseNotStarted",
      "msg": "Phase not started"
    },
    {
      "code": 6060,
      "name": "phaseNotCompleted",
      "msg": "Phase not completed"
    }
  ],
  "types": [
    {
      "name": "globalState",
      "docs": [
        "Main global state account storing presale configuration and statistics"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "docs": [
              "Authority that can update the global state"
            ],
            "type": "pubkey"
          },
          {
            "name": "mint",
            "docs": [
              "Mint address of the token being sold"
            ],
            "type": "pubkey"
          },
          {
            "name": "authorityBump",
            "docs": [
              "Bump seed for authority PDA"
            ],
            "type": "u8"
          },
          {
            "name": "treasuryWallet",
            "docs": [
              "Treasury wallet address for receiving all payments"
            ],
            "type": "pubkey"
          },
          {
            "name": "totalSupply",
            "docs": [
              "Total token supply (9 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "presaleAllocation",
            "docs": [
              "Total presale allocation (9 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "currentSalePhase",
            "docs": [
              "Current active sale phase (1-3)"
            ],
            "type": "u8"
          },
          {
            "name": "totalRaised",
            "docs": [
              "Total raised in native tokens"
            ],
            "type": "u64"
          },
          {
            "name": "totalRaisedUsd",
            "docs": [
              "Total raised in USD (6 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "totalSaleTarget",
            "docs": [
              "Total sale target in USD (6 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "isPlatformLaunched",
            "docs": [
              "Flag indicating if platform is launched"
            ],
            "type": "bool"
          },
          {
            "name": "creationTimestamp",
            "docs": [
              "Timestamp when presale was created"
            ],
            "type": "i64"
          },
          {
            "name": "saleTerminationTimestamp",
            "docs": [
              "Timestamp when presale will end"
            ],
            "type": "i64"
          },
          {
            "name": "saleEndedTimestamp",
            "docs": [
              "Timestamp when sale actually ended"
            ],
            "type": "i64"
          },
          {
            "name": "treasuryLockEndTimestamp",
            "docs": [
              "Timestamp when treasury lock ends"
            ],
            "type": "i64"
          },
          {
            "name": "tokenDecimals",
            "docs": [
              "Decimals of the token being sold"
            ],
            "type": "u8"
          },
          {
            "name": "isAuditCompleted",
            "docs": [
              "Flag indicating if audit is completed"
            ],
            "type": "bool"
          },
          {
            "name": "pythPriceKey",
            "docs": [
              "Pyth price feed key for native token"
            ],
            "type": "pubkey"
          },
          {
            "name": "distributionStarted",
            "docs": [
              "Flag indicating if distribution has started"
            ],
            "type": "bool"
          },
          {
            "name": "distributionEndTimestamp",
            "docs": [
              "Timestamp when distribution window ends (14 days after sale ends)"
            ],
            "type": "i64"
          },
          {
            "name": "totalSoldTokens",
            "docs": [
              "Total sold tokens"
            ],
            "type": "u64"
          },
          {
            "name": "isPaused",
            "docs": [
              "Flag indicating if operations are paused"
            ],
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "initializeEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "totalSupply",
            "type": "u64"
          },
          {
            "name": "presaleAllocation",
            "type": "u64"
          },
          {
            "name": "multisig",
            "type": "pubkey"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "multisig",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "owners",
            "type": {
              "vec": "pubkey"
            }
          },
          {
            "name": "threshold",
            "type": "u8"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "participant",
      "docs": [
        "Participant account to track individual wallet contributions"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "wallet",
            "docs": [
              "The wallet address of the participant"
            ],
            "type": "pubkey"
          },
          {
            "name": "totalContributedUsd",
            "docs": [
              "Total USD value contributed across all phases (6 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "totalTokensPurchased",
            "docs": [
              "Total tokens purchased across all phases (9 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "totalTokensClaimed",
            "docs": [
              "Total tokens claimed by the participant (9 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "firstClaimTimestamp",
            "docs": [
              "Timestamp when tokens were first claimed"
            ],
            "type": "i64"
          },
          {
            "name": "lastClaimTimestamp",
            "docs": [
              "Timestamp when tokens were last claimed"
            ],
            "type": "i64"
          },
          {
            "name": "claimCount",
            "docs": [
              "Number of claims made"
            ],
            "type": "u32"
          },
          {
            "name": "isFullyClaimed",
            "docs": [
              "Flag indicating if all tokens have been claimed"
            ],
            "type": "bool"
          },
          {
            "name": "firstPurchaseTimestamp",
            "docs": [
              "Timestamp of first purchase"
            ],
            "type": "i64"
          },
          {
            "name": "lastPurchaseTimestamp",
            "docs": [
              "Timestamp of last purchase"
            ],
            "type": "i64"
          },
          {
            "name": "purchaseCount",
            "docs": [
              "Number of purchases made"
            ],
            "type": "u32"
          },
          {
            "name": "bump",
            "docs": [
              "Bump seed for the PDA"
            ],
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "payOption",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "usdc"
          },
          {
            "name": "usdt"
          },
          {
            "name": "sol"
          }
        ]
      }
    },
    {
      "name": "priceFeedMessage",
      "repr": {
        "kind": "c"
      },
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "feedId",
            "docs": [
              "`FeedId` but avoid the type alias because of compatibility issues with Anchor's `idl-build` feature."
            ],
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "price",
            "type": "i64"
          },
          {
            "name": "conf",
            "type": "u64"
          },
          {
            "name": "exponent",
            "type": "i32"
          },
          {
            "name": "publishTime",
            "docs": [
              "The timestamp of this price update in seconds"
            ],
            "type": "i64"
          },
          {
            "name": "prevPublishTime",
            "docs": [
              "The timestamp of the previous price update. This field is intended to allow users to",
              "identify the single unique price update for any moment in time:",
              "for any time t, the unique update is the one such that prev_publish_time < t <= publish_time.",
              "",
              "Note that there may not be such an update while we are migrating to the new message-sending logic,",
              "as some price updates on pythnet may not be sent to other chains (because the message-sending",
              "logic may not have triggered). We can solve this problem by making the message-sending mandatory",
              "(which we can do once publishers have migrated over).",
              "",
              "Additionally, this field may be equal to publish_time if the message is sent on a slot where",
              "where the aggregation was unsuccesful. This problem will go away once all publishers have",
              "migrated over to a recent version of pyth-agent."
            ],
            "type": "i64"
          },
          {
            "name": "emaPrice",
            "type": "i64"
          },
          {
            "name": "emaConf",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "priceUpdateV2",
      "docs": [
        "A price update account. This account is used by the Pyth Receiver program to store a verified price update from a Pyth price feed.",
        "It contains:",
        "- `write_authority`: The write authority for this account. This authority can close this account to reclaim rent or update the account to contain a different price update.",
        "- `verification_level`: The [`VerificationLevel`] of this price update. This represents how many Wormhole guardian signatures have been verified for this price update.",
        "- `price_message`: The actual price update.",
        "- `posted_slot`: The slot at which this price update was posted."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "writeAuthority",
            "type": "pubkey"
          },
          {
            "name": "verificationLevel",
            "type": {
              "defined": {
                "name": "verificationLevel"
              }
            }
          },
          {
            "name": "priceMessage",
            "type": {
              "defined": {
                "name": "priceFeedMessage"
              }
            }
          },
          {
            "name": "postedSlot",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "purchaseEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "buyer",
            "type": "pubkey"
          },
          {
            "name": "phase",
            "type": "u8"
          },
          {
            "name": "tokensPurchased",
            "docs": [
              "Purchased token quantity (9 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "usdValue",
            "docs": [
              "USD equivalent paid (6 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "payOption",
            "type": {
              "defined": {
                "name": "payOption"
              }
            }
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "saleConfig",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "phase",
            "type": "u8"
          },
          {
            "name": "usdcPricePerToken",
            "type": "u64"
          },
          {
            "name": "usdtPricePerToken",
            "type": "u64"
          },
          {
            "name": "allocation",
            "type": "u64"
          },
          {
            "name": "targetRaise",
            "type": "u64"
          },
          {
            "name": "maxContributionPerWallet",
            "type": "u64"
          },
          {
            "name": "minContributionPerWallet",
            "type": "u64"
          },
          {
            "name": "tokensSold",
            "type": "u64"
          },
          {
            "name": "isActive",
            "type": "bool"
          },
          {
            "name": "startTime",
            "type": "i64"
          },
          {
            "name": "endTime",
            "type": "i64"
          },
          {
            "name": "availableTokens",
            "type": {
              "array": [
                "pubkey",
                2
              ]
            }
          }
        ]
      }
    },
    {
      "name": "saleEndedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "totalRaised",
            "docs": [
              "Total tokens raised/sold (9 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "totalRaisedUsd",
            "docs": [
              "Total USD value raised (6 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "salePhaseConfiguredEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "phase",
            "type": "u8"
          },
          {
            "name": "allocation",
            "type": "u64"
          },
          {
            "name": "usdcPricePerToken",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "tokenClaimedEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "participant",
            "docs": [
              "The participant who claimed tokens"
            ],
            "type": "pubkey"
          },
          {
            "name": "tokensClaimed",
            "docs": [
              "Amount of tokens claimed (9 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "remainingTokens",
            "docs": [
              "Remaining unclaimed tokens (9 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "treasuryTransferEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "recipient",
            "type": "pubkey"
          },
          {
            "name": "purpose",
            "type": "string"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "verificationLevel",
      "docs": [
        "Pyth price updates are bridged to all blockchains via Wormhole.",
        "Using the price updates on another chain requires verifying the signatures of the Wormhole guardians.",
        "The usual process is to check the signatures for two thirds of the total number of guardians, but this can be cumbersome on Solana because of the transaction size limits,",
        "so we also allow for partial verification.",
        "",
        "This enum represents how much a price update has been verified:",
        "- If `Full`, we have verified the signatures for two thirds of the current guardians.",
        "- If `Partial`, only `num_signatures` guardian signatures have been checked.",
        "",
        "# Warning",
        "Using partially verified price updates is dangerous, as it lowers the threshold of guardians that need to collude to produce a malicious price update."
      ],
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "partial",
            "fields": [
              {
                "name": "numSignatures",
                "type": "u8"
              }
            ]
          },
          {
            "name": "full"
          }
        ]
      }
    },
    {
      "name": "vestingDistributionEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "beneficiary",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "vestingSchedule",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "beneficiary",
            "type": "pubkey"
          },
          {
            "name": "totalAmount",
            "type": "u64"
          },
          {
            "name": "scheduleType",
            "type": {
              "defined": {
                "name": "vestingType"
              }
            }
          },
          {
            "name": "startTime",
            "type": "i64"
          },
          {
            "name": "cliffEndTime",
            "type": "i64"
          },
          {
            "name": "vestingEndTime",
            "type": "i64"
          },
          {
            "name": "claimedAmount",
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "vestingType",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "team"
          },
          {
            "name": "earlyContributor"
          },
          {
            "name": "strategic"
          },
          {
            "name": "participant"
          },
          {
            "name": "immediateRelease"
          }
        ]
      }
    }
  ]
};
